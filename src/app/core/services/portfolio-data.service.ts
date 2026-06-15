import { Injectable, signal, computed } from '@angular/core';
import { Profile } from '../models/profile.model';
import { SkillCategory } from '../models/skill.model';
import { Project, ProjectCategory } from '../models/project.model';
import { ExperienceItem } from '../models/experience.model';
import { Certification } from '../models/certification.model';
import { Testimonial } from '../models/testimonial.model';
import {
  MOCK_PROFILE,
  MOCK_SKILLS,
  MOCK_PROJECTS,
  MOCK_EXPERIENCE,
  MOCK_CERTIFICATIONS,
  MOCK_TESTIMONIALS
} from '../constants/mock-data';

@Injectable({ providedIn: 'root' })
export class PortfolioDataService {
  // ── State Signals ──────────────────────────────────────────────────────────
  readonly profile   = signal<Profile>(MOCK_PROFILE);
  readonly skills    = signal<SkillCategory[]>(MOCK_SKILLS);
  readonly projects  = signal<Project[]>(MOCK_PROJECTS);
  readonly experience = signal<ExperienceItem[]>(MOCK_EXPERIENCE);
  readonly certs     = signal<Certification[]>(MOCK_CERTIFICATIONS);
  readonly testimonials = signal<Testimonial[]>(MOCK_TESTIMONIALS);

  // ── Filter Signals ─────────────────────────────────────────────────────────
  readonly projectSearch   = signal<string>('');
  readonly projectCategory = signal<string>('All');
  readonly skillCategory   = signal<string>('All');

  // ── Computed Signals ───────────────────────────────────────────────────────
  readonly featuredProjects = computed(() =>
    this.projects().filter(p => p.featured)
  );

  readonly filteredProjects = computed(() => {
    const search = this.projectSearch().toLowerCase();
    const cat    = this.projectCategory();
    return this.projects().filter(p => {
      const matchSearch =
        !search ||
        p.title.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search) ||
        p.techStack.some(t => t.toLowerCase().includes(search));
      const matchCat = cat === 'All' || p.category === cat;
      return matchSearch && matchCat;
    });
  });

  readonly projectCategories = computed<string[]>(() => {
    const cats = new Set(this.projects().map(p => p.category));
    return ['All', ...Array.from(cats)];
  });

  readonly filteredSkills = computed(() => {
    const cat = this.skillCategory();
    if (cat === 'All') return this.skills();
    return this.skills().filter(c => c.name === cat);
  });

  readonly skillCategoryNames = computed<string[]>(() =>
    ['All', ...this.skills().map(c => c.name)]
  );

  readonly currentExperience = computed(() =>
    this.experience().find(e => e.current)
  );

  // ── Mutations ──────────────────────────────────────────────────────────────
  setProjectSearch(query: string) { this.projectSearch.set(query); }
  setProjectCategory(cat: string) { this.projectCategory.set(cat); }
  setSkillCategory(cat: string)   { this.skillCategory.set(cat); }
}
