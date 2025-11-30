import { useState } from 'react';

const TAGS = [
  'Apple',
  'Microsoft',
  'Microsemi',
  'MetaBank',
  'Meta',
  'Netflix',
  'Google',
  'Nvidia',
];

export function TagManager() {
  const [tags, setTags] = useState<string[]>(TAGS);

  return (
    <>
      {tags.map(tag => (
        <span key={tag}>
          {tag} <button>&times;</button>
        </span>
      ))}
    </>
  );
}
