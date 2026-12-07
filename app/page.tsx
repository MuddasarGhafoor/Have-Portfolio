import Image from 'next/image';
import Link from 'next/link';
import { profile } from '@/lib/data';
import './page.css';

export default function Home() {
  return (
    <article className="home" data-page="home">
      <section className="intro">
        <figure className="intro-avatar">
          <Image src={profile.avatar} alt={profile.name} width={480} height={480} priority />
        </figure>
        <div className="intro-content">
          <p className="intro-greeting">Hi, I&rsquo;m</p>
          <h1 className="intro-name">{profile.name}</h1>
          <p className="intro-role">{profile.role}</p>
          <p className="intro-tagline">{profile.tagline}</p>
          <div className="intro-actions">
            <Link href="/portfolio" className="btn primary">
              <ion-icon name="albums-outline"></ion-icon>
              View my work
            </Link>
            <Link href="/contact" className="btn outline">
              <ion-icon name="mail-outline"></ion-icon>
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
