import { projectIds as existingIds, projects as existingProjects } from './content.js';

const lapTab = {
  slug: 'laptab', title: 'LapTab', category: 'Web & mobile', subtitle: 'Three tools within reach on Windows.', status: 'Windows desktop preview', year: '2026',
  description: 'A native Windows utility with a radial file converter, a drag-and-drop shelf, and a webcam-aligned teleprompter.',
  role: 'Product design & Windows desktop development', tags: ['C#', '.NET 8', 'WPF', 'Win32'], image: 'laptab-cover', cover: 'laptab-cover', imageFit: 'contain',
  alt: 'LapTab screenshots showing the file conversion wheel, top-edge shelf, and teleprompter', caption: 'Actual LapTab window captures using sample files and script text.',
  gallery: ['laptab-convert', 'laptab-shelf', 'laptab-prompter'], galleryFit: 'contain',
  galleryAlt: ['Conversion wheel with Merge PDF selected for two source files', 'Expanded LapTab shelf with a note and a saved link', 'Prompter with a highlighted script phrase and capture exclusion enabled'],
  github: 'https://github.com/Marwane-Haddane/LapTab',
  problem: 'Reduce context switching while converting files, reusing clippings, and presenting on Windows.',
  built: ['Built a context-aware conversion wheel for PDF merging and image exports, with a standard file-picker fallback.', 'Implemented a floating shelf that accepts files, images, links, and text, with persistent pins.', 'Added script import, timed scrolling, local speech alignment, and a Windows capture-exclusion setting for the prompter.'],
  relevance: 'Native Windows overlays, cross-application drag-and-drop, and local document and speech processing.',
  limitation: 'PDF merges are image-based, and Office exports use simplified layouts. Live voice tracking and screen sharing need broader testing.',
};

export const projectIds = { ...existingIds, laptab: 23 };
export const projects = [lapTab, ...existingProjects];
