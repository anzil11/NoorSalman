export interface NavLinkItem {
  label: string;
  path: string;
}

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Contact Us', path: '/contact' },
];

export const FOOTER_QUICK_LINKS: NavLinkItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Contact Us', path: '/contact' },
];

export const FOOTER_PRODUCT_LINKS: NavLinkItem[] = [
  { label: 'All Products', path: '/products' },
  { label: 'Flashlights & Lighting', path: '/products?category=flashlights-lighting' },
  { label: 'Rechargeable & Desk Fans', path: '/products?category=fans-cooling' },
  { label: 'Kitchen & Household', path: '/products?category=kitchen-household' },
  { label: 'Batteries & Power', path: '/products?category=batteries-power' },
  { label: 'Grooming, Travel & Auto', path: '/products?category=personal-auto' },
];
