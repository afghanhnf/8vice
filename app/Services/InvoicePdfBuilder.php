<?php

namespace App\Services;

use App\Models\PaperOrder;

/**
 * Pure-PHP, zero-dependency vector PDF 1.4 invoice generator for paid/pending
 * research paper orders. Uses standard Type1 Helvetica fonts with WinAnsi-safe
 * text encoding so it runs reliably on any shared cPanel PHP installation.
 */
class InvoicePdfBuilder
{
    private const PAGE_WIDTH = 595.28;  // A4 pt
    private const PAGE_HEIGHT = 841.89; // A4 pt
    private const MARGIN_X = 44.0;
    private const CONTENT_WIDTH = 507.28; // 595.28 - 88

    public static function build(PaperOrder $order): string
    {
        $builder = new self();
        $stream = $builder->renderInvoiceStream($order);

        return $builder->assemblePdf($stream, '8vice Invoice ' . $order->order_id);
    }

    private function renderInvoiceStream(PaperOrder $order): string
    {
        $ops = [];
        $w = self::PAGE_WIDTH;
        $h = self::PAGE_HEIGHT;
        $mx = self::MARGIN_X;
        $cw = self::CONTENT_WIDTH;
        $rightX = $mx + $cw;

        $isPaid = $order->isPaid();
        $orderId = $this->sanitize((string) $order->order_id);
        $invoiceNo = 'INV-' . $orderId;

        $issuedAt = ($order->paid_at ?: $order->created_at ?: now())
            ->timezone('Asia/Jakarta')
            ->format('d M Y, H:i') . ' WIB';
        $paidAtText = $order->paid_at
            ? $order->paid_at->timezone('Asia/Jakarta')->format('d M Y, H:i') . ' WIB'
            : '-';

        $methodRaw = trim((string) ($order->payment_method ?: $order->payment_method_type_code ?: 'SumoPod QRIS'));
        $paymentMethod = $this->sanitize(strtoupper(str_replace('_', ' ', $methodRaw)));

        $buyerName = $this->sanitize((string) ($order->buyer_name ?: '-'));
        $buyerEmail = $this->sanitize((string) ($order->buyer_email ?: '-'));
        $buyerWhatsapp = $this->sanitize((string) ($order->buyer_whatsapp ?: '-'));

        $titleRaw = '';
        $insight = $order->insight;
        if ($insight) {
            $t = $insight->t;
            if (is_array($t)) {
                $titleRaw = (string) ($t['en'] ?? $t['id'] ?? $t['cn'] ?? '');
            } else {
                $titleRaw = (string) $t;
            }
        }
        $productTitle = $this->sanitize($titleRaw !== '' ? $titleRaw : '8vice Strategic Research Paper');
        $pagesCount = (int) ($insight?->paper_pages ?: 0);
        $productMeta = $pagesCount > 0
            ? "Digital Research Paper (PDF, {$pagesCount} Pages)"
            : 'Digital Research Paper (PDF Download)';

        $amount = (int) ($order->amount ?? 0);
        $amountFormatted = $this->formatRupiah($amount);
        $statusLabel = $isPaid ? 'PAID / LUNAS' : strtoupper($this->sanitize((string) ($order->status ?: 'PENDING')));

        // 1. Clean white background
        $ops[] = $this->rect(0, 0, $w, $h, [1, 1, 1]);

        // 2. Dark header band (#0B0D13) + red brand accent bar (#E63946)
        $headerH = 112;
        $headerY = $h - $headerH;
        $ops[] = $this->rect(0, $headerY, $w, $headerH, [0.043, 0.051, 0.075]);
        $ops[] = $this->rect(0, $headerY - 4, $w, 4, [0.902, 0.224, 0.275]);

        // Brand mark: "8vice."
        $ops[] = $this->text($mx, $h - 54, '8vice', 'F2', 30, [1, 1, 1]);
        $ops[] = $this->text($mx + 74.5, $h - 54, '.', 'F2', 30, [0.902, 0.224, 0.275]);
        $ops[] = $this->text($mx, $h - 74, 'Strategic Advisory & Cross-Border Research', 'F1', 9.5, [0.70, 0.74, 0.80]);
        $ops[] = $this->text($mx, $h - 89, 'https://8vice.com  |  Indonesia - China Gateway', 'F1', 8.5, [0.54, 0.58, 0.65]);

        // Right-aligned INVOICE header
        $ops[] = $this->textRight($rightX, $h - 40, 'INVOICE', 'F2', 20, [1, 1, 1]);
        $ops[] = $this->textRight($rightX, $h - 58, $invoiceNo, 'F2', 9.5, [0.95, 0.70, 0.72]);
        $ops[] = $this->textRight($rightX, $h - 73, 'Issued: ' . $issuedAt, 'F1', 8.5, [0.70, 0.74, 0.80]);

        // Status pill inside header
        $badgeW = $isPaid ? 94 : 104;
        $badgeH = 19;
        $badgeX = $rightX - $badgeW;
        $badgeY = $headerY + 11;
        $badgeFill = $isPaid ? [0.086, 0.639, 0.290] : [0.851, 0.467, 0.024];
        $ops[] = $this->rect($badgeX, $badgeY, $badgeW, $badgeH, $badgeFill);
        $ops[] = $this->textCenter($badgeX + ($badgeW / 2), $badgeY + 6, $statusLabel, 'F2', 8.2, [1, 1, 1]);

        // 3. Prominent highlighted Order ID card (so buyers never lose their re-download key)
        $cardTop = $headerY - 26;
        $cardH = 82;
        $cardY = $cardTop - $cardH;
        $ops[] = $this->rectStroke($mx, $cardY, $cw, $cardH, [1.0, 0.980, 0.922], [0.922, 0.702, 0.031], 1.2);
        $ops[] = $this->rect($mx, $cardY, 5, $cardH, [0.851, 0.467, 0.024]);

        $ops[] = $this->text($mx + 18, $cardTop - 20, 'ORDER ID  (SIMPAN UNTUK DOWNLOAD ULANG / SAVE THIS ID)', 'F2', 8.5, [0.573, 0.251, 0.055]);
        $ops[] = $this->text($mx + 18, $cardTop - 46, $orderId, 'F3', 21, [0.043, 0.051, 0.075]);
        $ops[] = $this->text(
            $mx + 18,
            $cardTop - 64,
            'Simpan invoice ini. Jika link hilang atau PDF lupa disimpan, buka 8vice.com/insights lalu masukkan Order ID di atas.',
            'F1',
            8.2,
            [0.37, 0.24, 0.09]
        );
        $ops[] = $this->text(
            $mx + 18,
            $cardTop - 75,
            'Keep this invoice. To re-download anytime without login: visit 8vice.com/insights -> Already Purchased? Use Order ID.',
            'F1',
            7.6,
            [0.48, 0.34, 0.16]
        );

        // 4. Two-column metadata: Bill To | Payment Details
        $metaTop = $cardY - 28;
        $colGap = 24;
        $colW = ($cw - $colGap) / 2;
        $col2X = $mx + $colW + $colGap;

        $ops[] = $this->text($mx, $metaTop, 'DITAGIHKAN KEPADA / BILL TO', 'F2', 8.2, [0.42, 0.46, 0.52]);
        $ops[] = $this->line($mx, $metaTop - 6, $mx + $colW, $metaTop - 6, [0.88, 0.90, 0.93], 0.8);
        $ops[] = $this->text($mx, $metaTop - 24, $this->truncate($buyerName, 44), 'F2', 11.5, [0.06, 0.08, 0.12]);
        $ops[] = $this->text($mx, $metaTop - 40, 'Email: ' . $this->truncate($buyerEmail, 42), 'F1', 9.2, [0.27, 0.31, 0.38]);
        $ops[] = $this->text($mx, $metaTop - 55, 'WhatsApp: ' . $this->truncate($buyerWhatsapp, 36), 'F1', 9.2, [0.27, 0.31, 0.38]);

        $ops[] = $this->text($col2X, $metaTop, 'DETAIL PEMBAYARAN / PAYMENT DETAILS', 'F2', 8.2, [0.42, 0.46, 0.52]);
        $ops[] = $this->line($col2X, $metaTop - 6, $col2X + $colW, $metaTop - 6, [0.88, 0.90, 0.93], 0.8);

        $detailRows = [
            ['Order ID', $orderId],
            ['Status', $statusLabel],
            ['Method', $this->truncate($paymentMethod, 26)],
            ['Paid At', $paidAtText],
        ];
        $dy = $metaTop - 24;
        foreach ($detailRows as [$lbl, $val]) {
            $ops[] = $this->text($col2X, $dy, $lbl, 'F1', 9.0, [0.42, 0.46, 0.52]);
            $ops[] = $this->textRight($rightX, $dy, $val, $lbl === 'Order ID' ? 'F3' : 'F2', 9.0, [0.06, 0.08, 0.12]);
            $dy -= 16;
        }

        // 5. Line items table
        $tableTop = $metaTop - 102;
        $thH = 26;
        $ops[] = $this->rect($mx, $tableTop - $thH, $cw, $thH, [0.075, 0.090, 0.133]);
        $ops[] = $this->text($mx + 12, $tableTop - 16.5, 'ITEM / DESKRIPSI PRODUK', 'F2', 8.5, [1, 1, 1]);
        $ops[] = $this->textCenter($mx + 335, $tableTop - 16.5, 'QTY', 'F2', 8.5, [1, 1, 1]);
        $ops[] = $this->textRight($rightX - 12, $tableTop - 16.5, 'JUMLAH / AMOUNT', 'F2', 8.5, [1, 1, 1]);

        $titleLines = $this->wrapText($productTitle, 52, 3);
        $rowH = max(56, 34 + (count($titleLines) * 14));
        $rowY = $tableTop - $thH - $rowH;
        $ops[] = $this->rectStroke($mx, $rowY, $cw, $rowH, [0.985, 0.988, 0.994], [0.87, 0.89, 0.92], 0.8);

        $lineY = $tableTop - $thH - 18;
        foreach ($titleLines as $lineText) {
            $ops[] = $this->text($mx + 12, $lineY, $lineText, 'F2', 10.2, [0.06, 0.08, 0.12]);
            $lineY -= 14;
        }
        $ops[] = $this->text($mx + 12, $rowY + 12, $productMeta, 'F1', 8.6, [0.42, 0.46, 0.52]);
        $ops[] = $this->textCenter($mx + 335, $tableTop - $thH - 22, '1', 'F1', 9.8, [0.16, 0.20, 0.26]);
        $ops[] = $this->textRight($rightX - 12, $tableTop - $thH - 22, $amountFormatted, 'F2', 10.2, [0.06, 0.08, 0.12]);

        // 6. Totals box (right aligned)
        $totW = 240;
        $totX = $rightX - $totW;
        $subY = $rowY - 26;
        $ops[] = $this->text($totX + 10, $subY, 'Subtotal', 'F1', 9.5, [0.38, 0.42, 0.49]);
        $ops[] = $this->textRight($rightX - 12, $subY, $amountFormatted, 'F1', 9.5, [0.16, 0.20, 0.26]);

        $ops[] = $this->text($totX + 10, $subY - 17, 'Currency', 'F1', 9.5, [0.38, 0.42, 0.49]);
        $ops[] = $this->textRight($rightX - 12, $subY - 17, $this->sanitize((string) ($order->currency ?: 'IDR')), 'F1', 9.5, [0.16, 0.20, 0.26]);

        $grandH = 34;
        $grandY = $subY - 62;
        $ops[] = $this->rect($totX, $grandY, $totW, $grandH, [0.043, 0.051, 0.075]);
        $ops[] = $this->text($totX + 12, $grandY + 12, $isPaid ? 'TOTAL PAID' : 'TOTAL DUE', 'F2', 10.0, [0.85, 0.88, 0.92]);
        $ops[] = $this->textRight($rightX - 12, $grandY + 11, $amountFormatted, 'F2', 13.0, [1, 1, 1]);

        // 7. Step-by-step re-download instructions box
        $guideTop = $grandY - 38;
        $guideH = 98;
        $guideY = $guideTop - $guideH;
        $ops[] = $this->rectStroke($mx, $guideY, $cw, $guideH, [0.968, 0.976, 0.988], [0.84, 0.87, 0.92], 0.8);
        $ops[] = $this->text($mx + 16, $guideTop - 20, 'CARA AKSES / DOWNLOAD ULANG RESEARCH PAPER (NO LOGIN)', 'F2', 8.8, [0.075, 0.090, 0.133]);

        $steps = [
            '1. Kunjungi halaman https://8vice.com/insights (atau https://8vice.com/payment/success).',
            '2. Pilih tombol "Sudah Pernah Beli? Pakai Order ID" / "Already Purchased? Use Order ID".',
            '3. Masukkan Order ID Anda: ' . $orderId . ' (huruf besar/kecil & tanda hubung bebas).',
            '4. Klik Preview PDF atau Download PDF kapan saja tanpa perlu membuat akun atau login.',
        ];
        $sy = $guideTop - 39;
        foreach ($steps as $step) {
            $ops[] = $this->text($mx + 16, $sy, $step, 'F1', 8.7, [0.22, 0.26, 0.33]);
            $sy -= 15.5;
        }

        // 8. Footer
        $footerY = 66;
        $ops[] = $this->line($mx, $footerY + 16, $rightX, $footerY + 16, [0.87, 0.89, 0.92], 0.8);
        $ops[] = $this->text(
            $mx,
            $footerY,
            'Invoice ini diterbitkan otomatis oleh sistem pembayaran 8vice dan sah sebagai bukti transaksi digital.',
            'F1',
            8.0,
            [0.45, 0.49, 0.56]
        );
        $ops[] = $this->text(
            $mx,
            $footerY - 13,
            'This is a computer-generated official receipt from 8vice.com. No physical signature is required.',
            'F1',
            7.6,
            [0.55, 0.59, 0.65]
        );
        $ops[] = $this->textRight($rightX, $footerY, '8vice.com', 'F2', 9.0, [0.902, 0.224, 0.275]);
        $ops[] = $this->textRight($rightX, $footerY - 13, 'Ref: ' . $orderId, 'F3', 7.6, [0.45, 0.49, 0.56]);

        return implode("\n", $ops) . "\n";
    }

    private function assemblePdf(string $contentStream, string $docTitle): string
    {
        $titleEsc = $this->escapePdf($this->sanitize($docTitle));

        $objects = [
            1 => "<< /Type /Catalog /Pages 2 0 R >>",
            2 => "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
            3 => sprintf(
                "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 %.2f %.2f] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>",
                self::PAGE_WIDTH,
                self::PAGE_HEIGHT
            ),
            4 => "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
            5 => "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
            6 => "<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold /Encoding /WinAnsiEncoding >>",
            7 => "<< /Length " . strlen($contentStream) . " >>\nstream\n" . $contentStream . "endstream",
            8 => "<< /Title ({$titleEsc}) /Producer (8vice Invoice Generator) /Creator (8vice.com) >>",
        ];

        $pdf = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
        $offsets = [0];

        foreach ($objects as $num => $body) {
            $offsets[$num] = strlen($pdf);
            $pdf .= "{$num} 0 obj\n{$body}\nendobj\n";
        }

        $xrefOffset = strlen($pdf);
        $count = count($objects) + 1;
        $pdf .= "xref\n0 {$count}\n";
        $pdf .= "0000000000 65535 f \n";
        for ($i = 1; $i < $count; $i++) {
            $pdf .= sprintf("%010d 00000 n \n", $offsets[$i]);
        }

        $pdf .= "trailer\n<< /Size {$count} /Root 1 0 R /Info 8 0 R >>\nstartxref\n{$xrefOffset}\n%%EOF\n";

        return $pdf;
    }

    private function rect(float $x, float $y, float $w, float $h, array $rgb): string
    {
        return sprintf(
            "%.3f %.3f %.3f rg %.2f %.2f %.2f %.2f re f",
            $rgb[0],
            $rgb[1],
            $rgb[2],
            $x,
            $y,
            $w,
            $h
        );
    }

    private function rectStroke(float $x, float $y, float $w, float $h, array $fillRgb, array $strokeRgb, float $lw = 1.0): string
    {
        return sprintf(
            "%.2f w %.3f %.3f %.3f rg %.3f %.3f %.3f RG %.2f %.2f %.2f %.2f re B",
            $lw,
            $fillRgb[0],
            $fillRgb[1],
            $fillRgb[2],
            $strokeRgb[0],
            $strokeRgb[1],
            $strokeRgb[2],
            $x,
            $y,
            $w,
            $h
        );
    }

    private function line(float $x1, float $y1, float $x2, float $y2, array $rgb, float $lw = 0.8): string
    {
        return sprintf(
            "%.2f w %.3f %.3f %.3f RG %.2f %.2f m %.2f %.2f l S",
            $lw,
            $rgb[0],
            $rgb[1],
            $rgb[2],
            $x1,
            $y1,
            $x2,
            $y2
        );
    }

    private function text(float $x, float $y, string $text, string $font, float $size, array $rgb): string
    {
        $escaped = $this->escapePdf($text);

        return sprintf(
            "BT /%s %.2f Tf %.3f %.3f %.3f rg 1 0 0 1 %.2f %.2f Tm (%s) Tj ET",
            $font,
            $size,
            $rgb[0],
            $rgb[1],
            $rgb[2],
            $x,
            $y,
            $escaped
        );
    }

    private function textRight(float $rightX, float $y, string $text, string $font, float $size, array $rgb): string
    {
        $width = $this->estimateWidth($text, $font, $size);

        return $this->text($rightX - $width, $y, $text, $font, $size, $rgb);
    }

    private function textCenter(float $centerX, float $y, string $text, string $font, float $size, array $rgb): string
    {
        $width = $this->estimateWidth($text, $font, $size);

        return $this->text($centerX - ($width / 2), $y, $text, $font, $size, $rgb);
    }

    /**
     * Conservative string width estimator for Type1 Helvetica/Courier so
     * right-aligned and centered labels line up cleanly.
     */
    private function estimateWidth(string $text, string $font, float $size): float
    {
        if ($font === 'F3') {
            return strlen($text) * 0.60 * $size;
        }

        $factor = $font === 'F2' ? 0.56 : 0.52;
        $sum = 0.0;
        $len = strlen($text);
        for ($i = 0; $i < $len; $i++) {
            $ch = $text[$i];
            if (str_contains('ilI.,:|!;\' ', $ch)) {
                $sum += 0.28;
            } elseif (str_contains('MWm@%', $ch)) {
                $sum += 0.84;
            } elseif (str_contains('ABCDEFGHJKLMNOPQRSTUVXYZ', $ch)) {
                $sum += 0.67;
            } else {
                $sum += $factor;
            }
        }

        return $sum * $size;
    }

    private function escapePdf(string $text): string
    {
        return str_replace(['\\', '(', ')', "\r", "\n"], ['\\\\', '\\(', '\\)', ' ', ' '], $text);
    }

    private function sanitize(string $text): string
    {
        $text = preg_replace('/[\x00-\x1F\x7F]+/', ' ', $text) ?? '';
        $text = trim($text);
        if ($text === '') {
            return '';
        }

        if (function_exists('iconv')) {
            $converted = @iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $text);
            if ($converted !== false && trim($converted) !== '') {
                $text = $converted;
            }
        }

        $text = preg_replace('/[^\x20-\x7E]/', '', $text) ?? '';

        return trim($text);
    }

    private function truncate(string $text, int $max): string
    {
        if (strlen($text) <= $max) {
            return $text;
        }

        return rtrim(substr($text, 0, max(1, $max - 3))) . '...';
    }

    /**
     * @return array<int, string>
     */
    private function wrapText(string $text, int $maxChars, int $maxLines = 3): array
    {
        $words = preg_split('/\s+/', trim($text)) ?: [];
        $lines = [];
        $current = '';

        foreach ($words as $index => $word) {
            $candidate = $current === '' ? $word : $current . ' ' . $word;
            if (strlen($candidate) <= $maxChars) {
                $current = $candidate;
            } else {
                if ($current !== '') {
                    $lines[] = $current;
                }
                if (count($lines) >= $maxLines - 1) {
                    $rest = trim(implode(' ', array_slice($words, $index)));
                    $current = $this->truncate($rest, $maxChars);
                    break;
                }
                $current = $word;
            }
        }

        if ($current !== '') {
            $lines[] = $this->truncate($current, $maxChars);
        }

        return empty($lines) ? ['Research Paper'] : array_slice($lines, 0, $maxLines);
    }

    private function formatRupiah(int $amount): string
    {
        return 'Rp ' . number_format(max(0, $amount), 0, ',', '.');
    }
}
