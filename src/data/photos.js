// Field photos (from the client). Cropped to remove GPS stamps; Astro converts them to WebP at build time.
import team from '../assets/photos/team.jpg';
import training from '../assets/photos/training.jpg';
import interview from '../assets/photos/interview.jpg';
import discussion from '../assets/photos/discussion.jpg';
import discussion2 from '../assets/photos/discussion-2.jpg';
import consultation from '../assets/photos/consultation.jpg';
import solar from '../assets/photos/solar.jpg';
import equipment from '../assets/photos/equipment.jpg';
import latrines from '../assets/photos/latrines.jpg';
import waterTank from '../assets/photos/water-tank.jpg';
import supplies from '../assets/photos/supplies.jpg';
import fieldVehicle from '../assets/photos/field-vehicle.jpg';

export const photos = {
  team: { src: team, alt: 'Field team standing together on a monitoring mission' },
  training: { src: training, alt: 'Participants in a training session' },
  interview: { src: interview, alt: 'Key informant interview with a community elder' },
  discussion: { src: discussion, alt: 'Focus group discussion held in the shade of trees' },
  discussion2: { src: discussion2, alt: 'Community members in a group discussion under a tree' },
  consultation: { src: consultation, alt: 'Consultation with community members outside a house' },
  solar: { src: solar, alt: 'Monitoring a solar-powered water scheme' },
  equipment: { src: equipment, alt: 'Inspecting the inverters of a water scheme' },
  latrines: { src: latrines, alt: 'Verifying a newly built latrine block' },
  waterTank: { src: waterTank, alt: 'Checking a water storage tank' },
  supplies: { src: supplies, alt: 'Verifying delivered supplies in a store' },
  fieldVehicle: { src: fieldVehicle, alt: 'Field vehicle on a remote dirt road' },
};

// Order and captions for the gallery on the Our Work page
export const gallery = [
  { ...photos.discussion, caption: 'Focus group discussion' },
  { ...photos.solar, caption: 'Monitoring a solar water scheme' },
  { ...photos.interview, caption: 'Key informant interview' },
  { ...photos.team, caption: 'Field team on assignment' },
  { ...photos.latrines, caption: 'Verifying WASH facilities' },
  { ...photos.supplies, caption: 'Verifying delivered supplies' },
  { ...photos.consultation, caption: 'Community consultation' },
  { ...photos.equipment, caption: 'Inspecting water-scheme equipment' },
  { ...photos.training, caption: 'Training and capacity building' },
  { ...photos.waterTank, caption: 'Checking water storage' },
  { ...photos.discussion2, caption: 'Community discussion' },
  { ...photos.fieldVehicle, caption: 'Reaching remote sites' },
];
