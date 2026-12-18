/** Retired back-office addresses must not load the public site shell. */
export function isRetiredAdminPath(path: string): boolean {
  const section = path.replace(/^\/+/, '').split('/')[0];
  return section === 'admin' || section === 'cms' || section === 'team' || section === 'backup';
}