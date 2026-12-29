export interface TrackPoint { lat: number; lon: number; /** metres, NaN when the file has none */ ele: number; /** km from the start */ km: number }
export interface ProfileOptions {
  /** Distance between two points of the profile, km. Default 0.05 */
  stepKm?: number;
  /** Heights are averaged over this distance, km. Default 0.3, 0 switches it off */
  smoothKm?: number;
}
export interface ClimbOptions extends ProfileOptions {
  /** Smallest height gain, m. Default 50 */
  minGainM?: number;
  /** Shortest climb, km. Default 0.5 */
  minLengthKm?: number;
  /** Lowest average gradient, percent. Default 3 */
  minGrade?: number;
  /** Road flatter than this counts against the climb and is trimmed from its ends, percent. Default 2 */
  baseGrade?: number;
  /** How much of a break a climb survives: metres lost against baseGrade. Default 30 */
  toleranceM?: number;
  /** The steepest part is measured over this distance, km. Default 0.5 */
  steepKm?: number;
}
export type Category = 'HC' | '1' | '2' | '3' | '4';
export interface Climb {
  startKm: number; endKm: number; lengthKm: number;
  gainM: number; startEleM: number; topEleM: number;
  /** percent */
  avgGrade: number;
  /** percent, over steepKm */
  maxGrade: number;
  steepestAtKm: number;
  score: number;
  category: Category | null;
}
export function parseTrack(text: string): TrackPoint[];
export function distanceKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }): number;
export function profile(points: TrackPoint[], options?: ProfileOptions): { km: number; ele: number }[];
export function findClimbs(points: TrackPoint[], options?: ClimbOptions): Climb[];
export function climbScore(lengthKm: number, avgGrade: number): number;
export function climbCategory(score: number): Category | null;
