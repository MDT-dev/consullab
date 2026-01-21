import React from 'react'

interface CareerDescriptionProps {
    html: string
}

export default function CareerDescription({ html }: CareerDescriptionProps) {
    return (
        <div
            className="career-description prose prose-lg max-w-none
        prose-headings:font-bold prose-headings:text-primary
        prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4
        prose-p:text-gray-700 prose-p:mb-4
        prose-ul:list-disc prose-ul:pl-5 prose-li:mb-2
        prose-strong:text-primary prose-strong:font-semibold"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
            dangerouslySetInnerHTML={{ __html: html }}
        />
    )
}