enum StatusCode {
    PUBLISHED = 'published',
    DRAFT = 'draft',
    DELETED = 'deleted',
}

async function getFaqs(req: {topicId: number, status: StatusCode}): Promise<{question: string, answer: string, tags: string[], likes: number, status: string}> {
    const res = await fetch('/faqs', {
        method: 'POST',
        body: JSON.stringify({req})
    });
    const data: {question: string, answer: string, tags: string[], likes: number, status: string} = await res.json();
    return data;
}