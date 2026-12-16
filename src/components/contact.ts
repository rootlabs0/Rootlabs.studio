// Studio name and contact details: the one place they live. The header and footer wordmarks, the navigation overlay,
// the team cards and profiles, About us and the closing contact section all read them from here, so change them here
// only.

/** The brand as it is written in the wordmark and the page title. */
export const BRAND = 'Root Labs'
/** The studio's full name, for the copyright lines. */
export const LEGAL_NAME = 'Root Labs Studio'

// TODO(content): confirm the address. It is the only email on the site.
export const EMAIL = 'hello@rootlabs.studio'

export type SocialLink = {
  label: string
  href: string
}

// TODO(content): the studio's own profile URLs. Instagram, LinkedIn and Dribbble used to link to the networks' home
// pages (instagram.com and so on), not to Root Labs, so they are left out until the real profiles are known. Every
// list of socials on the site renders whatever is in here, and nothing when it is empty.
export const SOCIALS: SocialLink[] = []
