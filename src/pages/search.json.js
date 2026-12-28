import { getCollection } from 'astro:content';
import { tagLabel } from '../utils/tags.js';

// Search index for the header search box. Built at build time, fetched on demand.

const BODY_LIMIT = 2500;

// Reduce an MDX body to plain searchable text.
function plain(source = '') {
    return source
        .replace(/^import .*$/gm, ' ')
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&nbsp;/g, ' ')
        .replace(/&[a-z]+;|&#\d+;/gi, ' ')
        .replace(/https?:\/\/\S+/g, ' ')
        // Instagram embed boilerplate would make every embedded post match "instagram".
        .replace(/View this post on Instagram/gi, ' ')
        .replace(/A post shared by [^()]*\(@[^)]*\)/gi, ' ')
        .replace(/[*_`>#|]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

const clip = (text, max) => (text.length > max ? text.slice(0, max).replace(/\s+\S*$/, '') + '…' : text);

export async function GET() {
    const [posts, pages] = await Promise.all([getCollection('blog'), getCollection('page')]);

    const docs = [
        ...posts
            .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
            .map((post) => ({
                title: post.data.title,
                intro: post.data.intro,
                tag: tagLabel(post.data.tag),
                date: post.data.pubDate.toISOString().slice(0, 10),
                url: `/blog/${post.id}`,
                body: plain(post.body).slice(0, BODY_LIMIT),
            })),
        ...pages.map((page) => {
            const body = plain(page.body);
            return {
                title: page.data.title,
                // Page intros are placeholders; show the start of the text instead.
                intro: clip(body, 140),
                tag: 'halaman',
                date: '',
                url: `/${page.id}`,
                body: body.slice(0, BODY_LIMIT),
            };
        }),
    ];

    return new Response(JSON.stringify(docs), {
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
}
