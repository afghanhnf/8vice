<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Subscriber;
use App\Models\ContactMessage;
use App\Models\JobApplication;
use Illuminate\Support\Facades\Storage;

class FormController extends Controller
{
    /**
     * Honeypot check. If 'website_url' is filled, it's a bot.
     */
    private function checkHoneypot(Request $request)
    {
        if ($request->filled('website_url')) {
            abort(403, 'Spam detected.');
        }
    }

    public function subscribe(Request $request)
    {
        $this->checkHoneypot($request);

        $validated = $request->validate([
            'email' => 'required|email|max:255',
            'name' => 'nullable|string|max:255',
        ]);

        $cleanName = !empty($validated['name']) ? trim(strip_tags((string) $validated['name'])) : null;

        Subscriber::updateOrCreate(
            ['email' => strtolower(trim($validated['email']))],
            [
                'name' => $cleanName !== '' ? $cleanName : null,
                'ip_address' => $request->ip(),
                'message' => 'Footer Newsletter (' . strtoupper(app()->getLocale()) . ')',
            ]
        );

        $msg = match (app()->getLocale()) {
            'cn' => '订阅成功！感谢您加入 8vice 商业洞察简报。',
            'id' => 'Berhasil berlangganan! Email Anda telah terdaftar untuk newsletter 8vice.',
            default => 'Successfully subscribed! Thank you for joining the 8vice newsletter.',
        };

        if ($request->wantsJson() && !$request->header('X-Inertia')) {
            return response()->json(['message' => $msg, 'status' => 'subscribed']);
        }

        return back()->with('success', $msg);
    }

    public function contact(Request $request)
    {
        $this->checkHoneypot($request);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'company' => 'nullable|string|max:255',
            'phone' => ['nullable', 'string', 'max:50', 'regex:/^[0-9+\-\s().]{5,30}$/'],
            'subject' => 'nullable|string|max:255',
            'message' => 'required|string|max:5000',
        ]);

        ContactMessage::create([
            'name' => trim(strip_tags((string) $validated['name'])),
            'email' => strtolower(trim((string) $validated['email'])),
            'company' => isset($validated['company']) ? trim(strip_tags((string) $validated['company'])) : null,
            'phone' => isset($validated['phone']) ? trim((string) $validated['phone']) : null,
            'subject' => isset($validated['subject']) && trim((string) $validated['subject']) !== ''
                ? trim(strip_tags((string) $validated['subject']))
                : 'Consultancy',
            'message' => trim(strip_tags((string) $validated['message'])),
            'ip_address' => $request->ip(),
        ]);

        return back()->with('success', 'Your message has been sent successfully. We will get back to you soon.');
    }

    public function trainingRequest(Request $request)
    {
        $this->checkHoneypot($request);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'company' => 'nullable|string|max:255',
            'email' => 'required|email|max:255',
            'learn' => 'required|string|max:5000',
            'format' => 'required|in:onsite,hybrid,online',
        ]);

        ContactMessage::create([
            'name' => trim(strip_tags((string) $validated['name'])),
            'email' => strtolower(trim((string) $validated['email'])),
            'company' => isset($validated['company']) ? trim(strip_tags((string) $validated['company'])) : null,
            'subject' => 'Training (' . ucfirst($validated['format']) . ')',
            'message' => trim(strip_tags((string) $validated['learn'])),
            'ip_address' => $request->ip(),
        ]);

        return back()->with('success', 'Your training request has been sent successfully.');
    }

    public function apply(Request $request)
    {
        $this->checkHoneypot($request);

        // Normalize linkedin URL if provided without protocol
        if ($request->filled('linkedin')) {
            $linkedin = trim((string) $request->input('linkedin'));
            if ($linkedin !== '' && !preg_match('~^https?://~i', $linkedin)) {
                $request->merge(['linkedin' => 'https://' . $linkedin]);
            }
        }

        // Map "open", empty, or string title to null or valid ID
        $careerId = $request->input('career_id');
        if ($careerId === 'open' || $careerId === '' || $careerId === null) {
            $careerId = null;
        } elseif (!is_numeric($careerId)) {
            $escaped = addcslashes((string) $careerId, '%_\\');
            $matched = \App\Models\Career::where('title', 'LIKE', '%' . $escaped . '%')->first();
            $careerId = $matched ? $matched->id : null;
        }
        $request->merge(['career_id' => $careerId]);

        $validated = $request->validate([
            'career_id' => 'nullable|exists:careers,id',
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'linkedin' => 'nullable|url:http,https|max:255',
            'cv' => 'required|file|mimes:pdf,doc,docx|max:5120', // Max 5MB
        ]);

        $cvPath = $request->file('cv')->store('cvs', 'local');

        JobApplication::create([
            'career_id' => $validated['career_id'],
            'name' => trim(strip_tags((string) $validated['name'])),
            'email' => strtolower(trim((string) $validated['email'])),
            'linkedin' => $validated['linkedin'] ?? null,
            'cv_path' => $cvPath,
            'ip_address' => $request->ip(),
        ]);

        return back()->with('success', 'Your application has been submitted successfully.');
    }
}
