/** Primary navigation. Each `id` must match a section's id attribute. */
export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

/** Footer links include Education, which is not in the top bar. */
export const footerNavigation = [
  ...navigation.slice(0, 5),
  { id: 'education', label: 'Education' },
  navigation[5],
];
