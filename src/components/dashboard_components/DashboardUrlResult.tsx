import { Copy, QrCode, CheckCircle2, ArrowLeft } from "lucide-react";

interface ShortUrlResultProps {
    shortUrl: string;
    onShortenAnother: () => void;
}

export default function DashboardShortUrlResult({
    shortUrl,
    onShortenAnother,
}: ShortUrlResultProps) {
    const handleCopy = () => {
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(shortUrl);
        } else {
            const textArea = document.createElement("textarea");
            textArea.value = shortUrl;
            textArea.style.position = "fixed"; 
            textArea.style.opacity = "0";
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            document.execCommand("copy");
            document.body.removeChild(textArea);
        }
    };

    return (
        <section className="w-full rounded-2xl text-left">
            <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 flex items-center justify-center bg-purple-100 rounded-full">
                    <CheckCircle2 size={28} className="text-purple-600" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Your link has been created!
                    </h1>
                    <p className="text-slate-500">
                        Copy and share it with your audience.
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 p-4 rounded-xl mb-8">
                <a
                    href={`https://${shortUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xl text-purple-600 font-semibold hover:underline truncate"
                >
                    {shortUrl}
                </a>
                <div className="ml-auto flex items-center gap-1">
                    <button
                        onClick={handleCopy}
                        className="p-2 text-slate-500 hover:bg-slate-200 rounded-lg transition-colors"
                        title="Copiar"
                    >
                        <Copy size={20} />
                    </button>
                    <button
                        className="p-2 text-slate-500 hover:bg-slate-200 rounded-lg transition-colors"
                        title="Gerar QR Code"
                    >
                        <QrCode size={20} />
                    </button>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-end gap-4">
                <button
                    onClick={onShortenAnother}
                    className="font-semibold text-lg text-slate-600 hover:text-purple-600 transition-colors flex items-center gap-2"
                >
                    <ArrowLeft size={16} /> Shorten another link
                </button>
            </div>
        </section>
    );
}
