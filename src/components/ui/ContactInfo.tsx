import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationArrow } from '@fortawesome/free-solid-svg-icons';
import { CONTACT_ITEMS } from '@/lib/constants';

interface ContactInfoProps {
  /** Heading level of the panel title; item titles sit one level below it. */
  headingLevel?: 'h2' | 'h3';
}

export function ContactInfo({ headingLevel = 'h3' }: ContactInfoProps) {
  const Heading = headingLevel;
  const ItemHeading = headingLevel === 'h2' ? 'h3' : 'h4';

  return (
    <div className="rounded-panel bg-primary p-5 sm:p-8">
      <Heading className="mb-2 text-heading font-semibold text-text-dark">
        İletişim Bilgileri
      </Heading>
      <div className="divide-y divide-accent/25">
        {CONTACT_ITEMS.map((item, index) => (
          <div key={index} className="flex items-start gap-4 py-4 last:pb-0">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-white text-accent-deep">
              <FontAwesomeIcon icon={item.icon} className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <ItemHeading className="text-base font-semibold text-text-dark">
                {item.title}
              </ItemHeading>
              <div className="text-[0.9375rem] leading-[1.6] text-text-light">
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.title === 'Instagram' ? '_blank' : undefined}
                    rel={item.title === 'Instagram' ? 'noopener noreferrer' : undefined}
                    className="link inline-block py-2.5 [overflow-wrap:anywhere]"
                  >
                    {/* Lets a long e-mail address wrap before the @ instead of mid-word */}
                    {item.href.startsWith('mailto:') ? (
                      <>
                        {item.content.split('@')[0]}
                        <wbr />@{item.content.split('@')[1]}
                      </>
                    ) : (
                      item.content
                    )}
                  </a>
                ) : (
                  <span className="whitespace-pre-line">{item.content}</span>
                )}

                {item.title === 'Adres' && (
                  <div className="mt-2">
                    <a
                      href="https://www.google.com/maps?q=40.7622984,29.9328223"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-control bg-white px-3 text-[0.9375rem] font-semibold text-accent-deep no-underline transition-colors duration-150 hover:text-accent-deeper hover:underline"
                    >
                      <FontAwesomeIcon icon={faLocationArrow} className="h-3.5 w-3.5" aria-hidden="true" />
                      Haritada Göster
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
