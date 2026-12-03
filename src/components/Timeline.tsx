import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { couple, schedule, type ScheduleEvent, type Venue } from '../data/content';
import { ease } from '../lib/motion';
import { SectionHeading } from './SectionHeading';

export function Timeline() {
  const bodyRef = useRef<HTMLDivElement>(null);
  // The spine draws itself in step with the scroll position
  const { scrollYProgress } = useScroll({ target: bodyRef, offset: ['start 70%', 'end 55%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 70, damping: 22, restDelta: 0.001 });

  return (
    <section className="section timeline" id="schedule">
      <SectionHeading eyebrow="Order of Events" title="The Day" subtitle={couple.date} />

      <div className="timeline__body" ref={bodyRef}>
        <div className="timeline__track" aria-hidden="true">
          <motion.div className="timeline__fill" style={{ scaleY }} />
        </div>

        {schedule.map((segment) => (
          <div className="timeline__segment" key={segment.venue.label}>
            <VenueMarker venue={segment.venue} />
            <ol className="timeline__list">
              {segment.events.map((event) => (
                <TimelineRow key={event.time} event={event} />
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}

function VenueMarker({ venue }: { venue: Venue }) {
  return (
    <motion.div
      className={`timeline__venue ${venue.icon ? 'timeline__venue--with-icon' : ''}`}
      initial={{ opacity: 0, y: 24, scale: 0.96, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 1.1, ease }}
    >
      {venue.icon && (
        // Arched niche resting on the card's top edge; the icon settles in after the card appears
        <motion.figure
          className="timeline__venue-icon"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.35, ease }}
        >
          <motion.img
            src={venue.icon.src}
            alt={venue.icon.alt}
            initial={{ scale: 1.25 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.35, ease }}
          />
        </motion.figure>
      )}
      <p className="eyebrow">{venue.label}</p>
      <h3 className="timeline__venue-name">{venue.name}</h3>
      <p className="timeline__venue-address">{venue.address}</p>
      <a
        className="timeline__venue-link"
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.mapsQuery)}`}
        target="_blank"
        rel="noreferrer"
      >
        Directions
      </a>
    </motion.div>
  );
}

function TimelineRow({ event }: { event: ScheduleEvent }) {
  return (
    <motion.li
      className="timeline__row"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.8, margin: '0px 0px -10% 0px' }}
    >
      <motion.time
        className="timeline__time"
        variants={{
          hidden: { opacity: 0, x: -40, filter: 'blur(6px)' },
          visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 1, ease } },
        }}
      >
        {event.time}
      </motion.time>

      <div className="timeline__node" aria-hidden="true">
        <motion.span
          className="timeline__dot"
          variants={{
            hidden: { scale: 0 },
            visible: { scale: 1, transition: { type: 'spring', stiffness: 260, damping: 16, delay: 0.15 } },
          }}
        />
        <motion.span
          className="timeline__pulse"
          variants={{
            hidden: { scale: 0.6, opacity: 0 },
            visible: { scale: [0.6, 2.4], opacity: [0.6, 0], transition: { duration: 1.4, delay: 0.25, ease: 'easeOut' } },
          }}
        />
      </div>

      <motion.div
        className="timeline__event"
        variants={{
          hidden: { opacity: 0, x: 40, filter: 'blur(6px)' },
          visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 1, delay: 0.1, ease } },
        }}
      >
        <h3>{event.title}</h3>
        <p>{event.detail}</p>
      </motion.div>
    </motion.li>
  );
}
