import toast from "react-hot-toast";
import { surpriseMePrompts } from "../constants";

export const looksLikeJson = (s) => /^\s*[{[]/.test(s);

// Scales each logo by the same factor as its StatCard size, so the three brand marks stay balanced.
export const brandIconBase = (statIconClass = 'w-12') => Number(statIconClass.match(/w-(\d+)/)?.[1] || 12) * 1.4;
export const brandIconSize = (model) => brandIconBase(model.statIconClass) * (model.chipScale ?? model.iconScale ?? 1);

export async function copyPrompt(prompt) {
    try {
        await navigator.clipboard.writeText(prompt);
        toast.success('Prompt copied to clipboard');
    } catch {
        toast.error('Failed to copy prompt');
    }
}

export function getRandomPrompt(prompt) {
    const available = surpriseMePrompts.filter((p) => p !== prompt);
    return available[Math.floor(Math.random() * available.length)];
}

export async function downloadImage(_id, photo) {
    const { saveAs } = await import('file-saver');
    const ext = photo.match(/\.(\w+)(?:\?|$)/)?.[1] || 'png';
    saveAs(photo, `${_id}.${ext}`);
}

export function optimizedImageUrl(url, width = 1440) {
    if (!url || !url.includes('res.cloudinary.com')) return url;
    return url.replace('/upload/', `/upload/f_auto,q_auto:best,w_${width},c_fill/`);
}

export function placeholderImageUrl(url) {
    if (!url || !url.includes('res.cloudinary.com')) return url;
    return url.replace('/upload/', '/upload/f_auto,q_auto:low,w_50,e_blur:200,c_fill/');
}

const SRCSET_WIDTHS = [400, 640, 828, 1080, 1440];

export function responsiveSrcSet(url) {
    if (!url || !url.includes('res.cloudinary.com')) return '';
    return SRCSET_WIDTHS
        .map(w => `${url.replace('/upload/', `/upload/f_auto,q_auto:best,w_${w},c_fill/`)} ${w}w`)
        .join(', ');
}

export const CARD_SIZES = [
    '(max-width: 479px) 92vw',
    '(max-width: 639px) 45vw',
    '(max-width: 1023px) 30vw',
    '22vw',
].join(', ');