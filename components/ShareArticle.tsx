"use client";

import { useState } from 'react';
import { Share2 } from 'lucide-react';

export function ShareArticle({ title, slug }: { title: string; slug: string }) {
    const url = new URL('/blog/' + encodeURIComponent(slug), 'https://monforfait.ma').toString();
    const [status, setStatus] = useState('');
    const [showLink, setShowLink] = useState(false);

    async function share() {
        setStatus('');
        if (typeof navigator.share === 'function') {
            try {
                await navigator.share({ title, url });
                return;
            } catch (error) {
                if (error instanceof Error && error.name === 'AbortError') return;
            }
        }
        try {
            await navigator.clipboard.writeText(url);
            setStatus('Lien copié.');
        } catch {
            setShowLink(true);
            setStatus('Copiez le lien de cet article.');
        }
    }

    return (
        <div className="mt-5 text-center">
            <button type="button" onClick={share} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-zinc-300 px-3 text-sm font-semibold text-blue-700 dark:text-blue-300">
                <Share2 aria-hidden="true" className="h-4 w-4" /> Partager l’article
            </button>
            <p role="status" className="text-sm">{status}</p>
            {showLink && <a className="break-all text-sm underline" href={url}>{url}</a>}
        </div>
    );
}
