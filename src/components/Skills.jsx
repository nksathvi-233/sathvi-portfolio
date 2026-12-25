import { Brain, Code2, Database, Layers, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SkillIcon } from './Icons';
import { ScrollWords } from './ScrollWords';

const GROUP_ICONS = {
  code: Code2,
  layers: Layers,
  database: Database,
  wrench: Wrench,
  brain: Brain,
};

export function Skills() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="skills" className="section section--alt" aria-labelledby="skills-heading">
      <div ref={ref} className={`container reveal${isVisible ? ' is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">03 // Technical Skills</span>
          <h2 id="skills-heading" className="section-title">
            <ScrollWords text="Skills & Core Foundations" staggerMs={50} />
          </h2>
          <p className="section-subtitle">
            <ScrollWords
              text="Programming languages, core computer science concepts, database basics, and development environments."
              staggerMs={20}
              baseDelayMs={80}
            />
          </p>
        </div>

        <div className="skills-groups">
          {portfolioData.skillGroups.map((group) => {
            const GroupIcon = GROUP_ICONS[group.iconKey] || Code2;
            return (
              <div key={group.id} className={`skill-group skill-group--${group.id}`}>
                <div className="skill-group__header">
                  <div className="skill-group__icon" aria-hidden="true">
                    <GroupIcon size={17} />
                  </div>
                  <h3 className="skill-group__title">{group.category}</h3>
                </div>

                <div className="skill-cards">
                  {group.items.map((skill) => (
                    <div key={skill.name} className="skill-card">
                      <div className="skill-card__badge" aria-hidden="true">
                        <SkillIcon iconKey={skill.iconKey} />
                      </div>
                      <span className="skill-card__name">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
