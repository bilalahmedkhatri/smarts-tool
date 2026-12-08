export interface PublicContact {
  label: string;
  href: string;
}

// Populate only after the owner supplies verified public contact details.
// This activates the page, footer link and discovery entries together.
export const verifiedContact: PublicContact | null = {
  label: 'merceralexrusskie@gmail.com',
  href: 'mailto:merceralexrusskie@gmail.com',
};
