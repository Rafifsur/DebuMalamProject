const s3BaseUrl = process.env.NEXT_PUBLIC_S3_ASSET_BASE_URL?.trim().replace(/\/+$/, '');

function normalizePath(path: string): string {
  return path.replace(/^\/+/, '');
}

function fallbackPath(path: string): string {
  const normalizedPath = normalizePath(path);

  if (
    normalizedPath === 'motor1.png' ||
    normalizedPath === 'motor2.png' ||
    normalizedPath === 'motor3.png' ||
    normalizedPath === 'jawo.jpg' ||
    normalizedPath === 'logo.jpg'
  ) {
    return `/${normalizedPath}`;
  }

  if (/^[^/]+\.[a-z0-9]+$/i.test(normalizedPath)) {
    return `/${normalizedPath}`;
  }

  if (normalizedPath.includes('/projects/motor/')) {
    return '/motor1.png';
  }

  if (normalizedPath.includes('/projects/mobil/')) {
    return '/motor2.png';
  }

  if (normalizedPath.includes('/projects/truck/')) {
    return '/motor3.png';
  }

  if (normalizedPath.includes('/services/motor/')) {
    return '/motor1.png';
  }

  if (normalizedPath.includes('/services/mobil/')) {
    return '/motor2.png';
  }

  if (normalizedPath.includes('/services/truck/')) {
    return '/motor3.png';
  }

  if (normalizedPath.includes('/team/')) {
    return normalizedPath.includes('alif') ? '/motor2.png' : '/motor3.png';
  }

  if (normalizedPath.includes('hero')) {
    return '/jawo.jpg';
  }

  if (normalizedPath.includes('logo')) {
    return '/logo.jpg';
  }

  return '/logo.jpg';
}

export function imageSrc(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const normalizedPath = normalizePath(path);

  if (s3BaseUrl) {
    return `${s3BaseUrl}/${normalizedPath}`;
  }

  return fallbackPath(normalizedPath);
}
