const external = { target: '_blank', rel: 'noopener noreferrer' };

const Timeline = ({ items }) => (
  <ul className="space-y-12">
    {items.map((item) => (
      <li key={item.id}>
        <div className="flex items-center gap-3">
          <img
            src={item.logo}
            alt=""
            width={item.logoWidth}
            height={item.logoHeight}
            className={`-my-1.5 -ml-1 h-10 w-10 shrink-0 object-contain${item.logoInset ? ' p-1' : ''}`}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[17px] min-[360px]:shrink-0">
                <a href={item.url} {...external} className="title-link">
                  {item.name}
                </a>
              </h3>
              <p className="meta text-right">
                {/* May wrap before "(expected)", never inside the years */}
                {item.period.split(' ').map((part, i) => (
                  <span key={part}>
                    {i > 0 && ' '}
                    <span className="whitespace-nowrap">{part}</span>
                  </span>
                ))}
              </p>
            </div>
            {item.role && <p className="meta">{item.role}</p>}
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {item.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {item.thesis && (
            <p>
              Thesis:{' '}
              <a href={item.thesis.url} {...external} className="link">
                {item.thesis.title}
              </a>
            </p>
          )}
          {item.link && (
            <p>
              <a href={item.link.url} {...external} className="link">
                {item.link.label}
              </a>
            </p>
          )}
        </div>
      </li>
    ))}
  </ul>
);

export default Timeline;
