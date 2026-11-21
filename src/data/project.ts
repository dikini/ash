import sources from '../../sources.json';
import { sourceTag } from '../../scripts/source-config.mjs';

const webUrl = (repository: string) => repository.replace(/\.git$/, '');
const languageSource = sources.repositories[sources.checkpoint.source as keyof typeof sources.repositories];
const referenceSource = sources.repositories[sources.reference.source as keyof typeof sources.repositories];
export default {
  languageRevision: sources.checkpoint.revision,
  languageLabel: sourceTag(languageSource, sources.checkpoint.revision) ?? sources.checkpoint.revision.slice(0, 7),
  referenceLabel: (revision: string) => sourceTag(referenceSource, revision) ?? revision.slice(0, 7),
  reviewed: sources.checkpoint.reviewed ?? undefined,
  toolchain: sources.checkpoint.toolchain,
  repository: webUrl(languageSource.repository),
  referenceRepository: webUrl(referenceSource.repository),
  studyRepository: webUrl(sources.repositories[sources.study.source as keyof typeof sources.repositories].repository),
  studyRoute: sources.study.route,
  referenceRoutes: Object.fromEntries(sources.reference.groups.map(group => [group.id, group.route])) as Record<string, string>,
};
