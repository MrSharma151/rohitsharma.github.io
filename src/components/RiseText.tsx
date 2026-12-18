import { Fragment } from 'react';

/** Text whose words rise into place one after another, once an enclosing `data-reveal` is on screen. */
export const RiseText = ({ text }: { text: string }) => (
  <>
    {text.split(' ').map((word, index) => (
      <Fragment key={index}>
        {index > 0 && ' '}
        <span className="rise-clip">
          <span className="rise" style={{ transitionDelay: `${index * 70}ms` }}>
            {word}
          </span>
        </span>
      </Fragment>
    ))}
  </>
);
