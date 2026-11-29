import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react';

const Navbar = () => {
  const { t } = useTranslation(['translation', 'common']);

  const [selected, setSelected] = useState<string | null>(null)

  useEffect(() => {
    const hash = window.location.hash

    if (hash) {
      setSelected(hash.substring(1))
    }

  }, [selected])

  const links = [
    { key: 'home' },
    { key: 'about' },
    { key: 'experience' },
    { key: 'projects' },
    { key: 'contact' }
  ];

  const selectItem = (item: string) => {
    setSelected(item)
  }

  return (
    <nav
      aria-label={t('navAriaLabel', { ns: 'common' })}
      className='max-lg:w-full max-lg:p-3'
    >
      <ul className='w-auto flex flex-row gap-3 p-2 max-lg:flex-col'>
        {links.map(({ key }) => (
          <li key={key}
            onClick={() => selectItem(key)}
            className={`py-2 text-sm font-semibold rounded-lg cursor-pointer max-lg:w-full
          px-4
  transition-colors duration-200 ease-in-out
  hover:bg-border ${key === selected ? 'bg-border' : 'bg-transparent'}`}
          >
            <a href={'#' + key}
              className='text-text-primary font-dm-sans text-base'>
              {t(`nav.${key}`, { ns: 'translation' })}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;