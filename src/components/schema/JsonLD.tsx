import type { ReactNode } from 'react';

type JsonLDProps = { data: Record<string, unknown> };

const JsonLD = ({ data }: JsonLDProps) => {
   return <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
};

export default JsonLD;
