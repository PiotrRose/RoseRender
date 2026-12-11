// Dane kontaktowe i linki. Uzupełnij, gdy Piotr je zatwierdzi.
// Pusta wartość = strona pokazuje oznaczony placeholder zamiast linku.

export const contact = {
  /** Publiczny e-mail do strony, np. 'kontakt@roserender.com'. NIE wpisywać prywatnego adresu konta. */
  email: 'piotr@roserender.com',
  /** Linki do profili, np. { label: 'ArtStation', href: 'https://www.artstation.com/...' } */
  socials: [
    { label: 'ArtStation', href: 'https://www.artstation.com/piotr_rose', text: 'piotr_rose', icon: 'artstation' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/piotr-r%C3%B3%C5%BCycki/', text: 'Piotr Różycki', icon: 'linkedin' },
    { label: 'Instagram', href: 'https://www.instagram.com/piotr_rose/', text: 'piotr_rose', icon: 'instagram' },
  ] as { label: string; href: string; text?: string; icon?: string }[],
};
