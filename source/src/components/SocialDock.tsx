import { github, linkedin } from '../data';
import { GithubIcon, LinkedinIcon } from './Icons';

/** Small floating corner of links to the profiles that matter, visible on every scroll position. */
export default function SocialDock() {
  return (
    <div className="dock">
      <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <GithubIcon />
      </a>
      <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <LinkedinIcon />
      </a>
    </div>
  );
}
