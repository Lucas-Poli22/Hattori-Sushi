import { useState } from "react";
import teamImage from "./assets/equipe-hattori.jpg";
import creatorOne from "./assets/creatrice.jpg";
import creatorTwo from "./assets/createur.jpg";
import creatorThree from "./assets/jules.png";
import hattoriLogo from "./assets/logo-hattori.png";
import heroImage from "./assets/gallery/presentation.jpg";
import galleryOne from "./assets/gallery/photo-01.jpg";
import galleryTwo from "./assets/gallery/photo-02.jpg";
import galleryThree from "./assets/gallery/photo-03.jpg";
import galleryFour from "./assets/gallery/photo-04.jpg";
import galleryFive from "./assets/gallery/photo-05.jpg";
import gallerySix from "./assets/gallery/photo-06.jpg";

const gallery = [
  { src: galleryOne, alt: "Nigiri de saumon et de thon présentés sur une assiette noire" },
  { src: galleryTwo, alt: "Sushi signature au sésame et à la ciboule" },
  { src: galleryThree, alt: "Assortiment coloré de makis Hattori" },
  { src: galleryFour, alt: "Maki au saumon servi avec gingembre et wasabi" },
  { src: galleryFive, alt: "California rolls dressés avec des légumes croquants" },
  { src: gallerySix, alt: "Création de sushi préparée par Hattori" },
];

const menu = [
  {
    category: "À partager",
    japanese: "分け合う",
    items: [
      ["Edamame au sel de mer", "Fèves de soja, fleur de sel", "4,50 €"],
      ["Gyoza poulet", "6 pièces, sauce ponzu maison", "7,90 €"],
      ["Tartare de saumon", "Avocat, sésame, ponzu", "10,90 €"],
    ],
  },
  {
    category: "Sushi & maki",
    japanese: "寿司",
    items: [
      ["Saumon nigiri", "2 pièces", "5,20 €"],
      ["California signature", "Saumon, avocat, fromage frais — 8 pièces", "9,90 €"],
      ["Assortiment Hattori", "18 pièces choisies par le chef", "24,90 €"],
    ],
  },
  {
    category: "Plats chauds",
    japanese: "温かい料理",
    items: [
      ["Poulet teriyaki", "Riz japonais, légumes de saison", "15,90 €"],
      ["Saumon laqué", "Miso, riz vinaigré, légumes", "17,90 €"],
      ["Yakisoba végétarien", "Nouilles sautées, légumes croquants", "13,90 €"],
    ],
  },
];

type FooterInfo = {
  title: string;
  content: string;
  sections?: { title: string; text: string }[];
};

const footerLinks: FooterInfo[] = [
  {
    title: "Charte graphique",
    content:
      "L’identité visuelle de Hattori Sushi traduit une cuisine japonaise précise, contemporaine et accueillante.",
    sections: [
      {
        title: "Concept et positionnement",
        text: "L’univers Hattori Sushi associe la sobriété japonaise à la chaleur d’un restaurant de proximité. L’identité doit rester élégante sans être intimidante, artisanale sans devenir rustique, et contemporaine sans perdre son authenticité.",
      },
      {
        title: "Palette principale",
        text: "Le noir encre (#161616) évoque la précision et la profondeur. L’ivoire riz (#F3EFE7) apporte douceur et lisibilité. Le rouge vermillon (#C51E2C), utilisé avec parcimonie, souligne les actions, les titres importants et les détails identitaires. Le gris minéral (#8E8A82) accompagne les informations secondaires.",
      },
      {
        title: "Typographies",
        text: "Italiana est utilisée pour les grands titres et les expressions éditoriales : elle apporte élégance et personnalité. DM Sans est réservée aux textes, menus, prix et informations pratiques pour garantir une lecture claire. Les capitales très espacées servent uniquement aux petits repères et aux libellés.",
      },
      {
        title: "Signature et symbole",
        text: "La signature HATTORI utilise des capitales espacées, accompagnées de la mention SUSHI · 53200. Le symbole circulaire aux deux traits croisés rappelle à la fois les baguettes, le geste du chef et un sceau japonais. Il doit toujours conserver suffisamment d’espace autour de lui.",
      },
      {
        title: "Photographie",
        text: "Les images privilégient des cadrages proches, des textures naturelles et une lumière chaude mais maîtrisée. Les plats restent les sujets principaux. Les arrière-plans sombres valorisent les couleurs des produits, tandis que les portraits d’équipe doivent rester spontanés, simples et humains.",
      },
      {
        title: "Mise en page",
        text: "La composition repose sur de grands espaces, des contrastes marqués et une hiérarchie nette. Les blocs ne doivent pas être surchargés. Le rouge guide le regard sans dominer la page. Les lignes fines servent à séparer les informations et rappellent la précision du geste culinaire.",
      },
      {
        title: "Ton rédactionnel",
        text: "Le ton est direct, chaleureux et précis. Les phrases restent courtes et évitent le vocabulaire trop technique. La marque parle de savoir-faire, de produits, de partage et d’accueil avec simplicité, sans exagération commerciale.",
      },
      {
        title: "Règles d’utilisation",
        text: "Ne pas modifier les proportions du symbole, ajouter d’effets décoratifs au logo, multiplier les couleurs ou utiliser le rouge sur de longues zones de texte. Conserver un contraste suffisant entre texte et fond. Cette charte constitue la base numérique actuelle et pourra être complétée par les fichiers du logo officiel.",
      },
    ],
  },
  {
    title: "Mentions légales",
    content:
      "Informations relatives à l’éditeur, à l’hébergement et aux conditions d’utilisation du site Hattori Sushi.",
    sections: [
      {
        title: "Éditeur et propriétaire du site",
        text: "Le site Hattori Sushi est édité par TK-SUSHI, SARL située 20 place Quinefault, 53200 Château-Gontier-sur-Mayenne. SIRET : 813 904 869 00019. Le directeur de la publication est Lucas Poli.",
      },
      {
        title: "Conception et maintenance du site",
        text: "Le site a été conçu par Lei, Lucas Poli et Jules. Ils assurent la création graphique, l’intégration des contenus et la maintenance technique du site.",
      },
      {
        title: "Hébergeur",
        text: "Le site est hébergé par GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.",
      },
      {
        title: "Conditions d’utilisation et droit applicable",
        text: "L’utilisation du site implique l’acceptation des présentes conditions. Le site et ses contenus sont soumis au droit français. Tout litige relève des juridictions françaises compétentes.",
      },
      {
        title: "Limitation de responsabilité",
        text: "TK-SUSHI veille à fournir des informations exactes et actualisées, mais ne peut garantir l’absence d’erreur. Les horaires, menus, tarifs et disponibilités sont indicatifs et doivent être confirmés auprès du restaurant.",
      },
      {
        title: "Protection des données personnelles",
        text: "Le site ne comporte actuellement aucun formulaire et ne collecte directement aucune donnée personnelle. Lors d’un contact par téléphone ou Instagram, les données éventuellement transmises sont utilisées uniquement pour traiter la demande. Vous pouvez exercer vos droits auprès de TK-SUSHI à l’adresse postale indiquée ci-dessus.",
      },
      {
        title: "Informations sur les cookies",
        text: "Le site ne dépose aucun cookie publicitaire ou de suivi. L’hébergeur peut toutefois traiter des données techniques strictement nécessaires à la sécurité et au bon fonctionnement du service.",
      },
      {
        title: "Accès au site et règles d’usage",
        text: "L’accès au site est gratuit, hors coûts de connexion. Toute reproduction, modification, utilisation abusive ou tentative de perturbation du site est interdite sans autorisation préalable.",
      },
    ],
  },
];

function Mark() {
  return (
    <img className="mark" src={hattoriLogo} alt="" aria-hidden="true" />
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="instagram-icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle className="instagram-dot" cx="17.4" cy="6.8" r="1" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="contact-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.2 3.5 4.5 5.1c-.8.5-.9 1.5-.6 2.4 2.1 6.1 6.5 10.5 12.6 12.6.9.3 1.9.2 2.4-.6l1.6-2.7c.3-.6.2-1.3-.4-1.7l-3.2-2.2c-.5-.3-1.1-.3-1.5.1l-1.5 1.5a14.2 14.2 0 0 1-4.4-4.4L11 8.6c.4-.4.4-1 .1-1.5L8.9 3.9c-.4-.6-1.1-.7-1.7-.4Z" />
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeInfo, setActiveInfo] = useState<FooterInfo | null>(null);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#accueil" aria-label="Hattori Sushi, accueil">
          <Mark />
          <span>
            <strong>HATTORI</strong>
            <small>SUSHI · 53200</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Ouvrir le menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Navigation principale">
          <a href="#histoire" onClick={closeMenu}>Notre histoire</a>
          <a href="#carte" onClick={closeMenu}>La carte</a>
          <a href="#photos" onClick={closeMenu}>Photos</a>
          <a href="#equipe" onClick={closeMenu}>L’équipe</a>
          <a href="#contact" onClick={closeMenu}>Nous trouver</a>
          <a className="nav-cta" href="tel:+33253686020" onClick={closeMenu}>Réserver</a>
        </nav>
      </header>

      <section className="hero" id="accueil">
        <img src={heroImage} alt="Assortiment de sushis Hattori sur une assiette en céramique" />
        <div className="hero-shade" />
        <div className="hero-content pr-[45px] pt-[42px]">
          <div className="eyebrow"><span /> Château-Gontier · Mayenne</div>
          <h1>Le Japon,<br /><em>tout près d’ici.</em></h1>
          <p>Du bon riz, du poisson frais, et le geste juste.</p>
          <div className="hero-actions">
            <a className="button primary" href="#carte">Découvrir la carte <ArrowIcon /></a>
            <a className="text-link" href="tel:+33253686020">02 53 68 60 20</a>
          </div>
        </div>
        <a className="scroll-hint" href="#histoire"><span /> Découvrir</a>
      </section>

      <section className="story section" id="histoire">
        <div className="section-number">01</div>
        <div className="story-intro">
          <p className="kicker">Notre maison</p>
          <h2>Le goût du <em>geste juste.</em></h2>
        </div>
        <div className="story-copy">
          <p className="lead">Chez Hattori Sushi, nous faisons les choses simplement : un riz bien préparé, des produits choisis avec soin et des pièces réalisées à la commande.</p>
          <p>Installés à Château-Gontier, nous avons voulu créer un lieu où l’on peut découvrir une cuisine japonaise accessible, généreuse et sans artifice.</p>
          <p>Notre objectif est le même chaque jour : bien préparer, bien accueillir et vous donner envie de revenir.</p>
          <a className="line-link" href="#equipe">Rencontrer l’équipe <ArrowIcon /></a>
        </div>
        <div className="sun" aria-hidden="true">服<br />部</div>
      </section>

      <section className="menu-section section" id="carte">
        <div className="menu-heading">
          <div>
            <p className="kicker light">À la carte</p>
            <h2>Nos essentiels</h2>
          </div>
          <p>Des classiques japonais et quelques signatures, préparés sur place selon les arrivages.</p>
        </div>
        <div className="menu-grid">
          {menu.map((group) => (
            <article className="menu-column" key={group.category}>
              <div className="menu-title">
                <h3>{group.category}</h3>
                <span>{group.japanese}</span>
              </div>
              {group.items.map(([name, description, price]) => (
                <div className="dish" key={name}>
                  <div>
                    <h4>{name}</h4>
                    <p>{description}</p>
                  </div>
                  <strong>{price}</strong>
                </div>
              ))}
            </article>
          ))}
        </div>
        <p className="menu-note">Carte indicative · Disponibilités et tarifs susceptibles d’évoluer</p>
      </section>

      <section className="gallery-section section" id="photos">
        <div className="gallery-heading">
          <div>
            <p className="kicker">En images</p>
            <h2>Des images pour<br /><em>vous faire saliver.</em></h2>
          </div>
          <p>Quelques créations de la maison, préparées avec précision et servies avec simplicité.</p>
        </div>
        <div className="photo-grid">
          {gallery.map((photo, index) => (
            <figure key={photo.src} className={`photo-${index + 1}`}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <figcaption><span>0{index + 1}</span> Hattori Sushi</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="team section" id="equipe">
        <div className="team-photo">
          <img src={teamImage} alt="L’équipe du restaurant Hattori Sushi devant le restaurant" />
          <span>Une équipe,<br />une même passion.</span>
        </div>
        <div className="team-copy">
          <p className="kicker">L’équipe Hattori</p>
          <h2>Bienvenue <em>chez nous.</em></h2>
          <p>En salle comme en cuisine, nous partageons le même souci du détail et le plaisir de vous recevoir. Une équipe complémentaire, animée par l’envie de faire découvrir une cuisine japonaise accessible et généreuse.</p>
          <blockquote>« Faire simple, bon et toujours avec attention. »</blockquote>
        </div>
      </section>

      <section className="visit section" id="contact">
        <div className="visit-copy">
          <p className="kicker light">Nous trouver</p>
          <h2>On se retrouve<br /><em>à table ?</em></h2>
          <div className="contact-grid">
            <div>
              <span>Adresse</span>
              <p>Château-Gontier-sur-Mayenne<br />53200 · France</p>
              <a href="https://www.google.com/maps/search/?api=1&query=Hattori+Sushi+Chateau-Gontier" target="_blank" rel="noreferrer">Ouvrir dans Google Maps ↗</a>
            </div>
            <div>
              <span>Contact</span>
              <a className="contact-link" href="tel:+33253686020"><PhoneIcon /> 02 53 68 60 20</a>
              <a className="instagram-link" href="https://www.instagram.com/hattori53200/" target="_blank" rel="noreferrer">
                <InstagramIcon /> @hattori53200 ↗
              </a>
            </div>
          </div>
        </div>
        <div className="hours-card">
          <p className="kicker">Horaires</p>
          <div className="hours"><span>Lundi</span><strong>Fermé</strong></div>
          <div className="hours"><span>Mardi — Jeudi</span><strong>12h–14h · 19h–21h30</strong></div>
          <div className="hours"><span>Vendredi — Samedi</span><strong>12h–14h · 19h–22h</strong></div>
          <div className="hours"><span>Dimanche</span><strong>Fermé</strong></div>
          <small>Horaires indicatifs — appelez-nous pour confirmation.</small>
          <a className="button primary full" href="tel:+33253686020">Appeler pour réserver <ArrowIcon /></a>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#accueil">
          <Mark />
          <span><strong>HATTORI</strong><small>SUSHI · 53200</small></span>
        </a>
        <p>© {new Date().getFullYear()} Hattori Sushi</p>
        <p>Château-Gontier-sur-Mayenne</p>
      </footer>
      <section className="fine-print" aria-label="Informations légales et crédits">
        <div className="fine-creators">
          <span>Site créé par</span>
          <div>
            <img src={creatorOne} alt="" />
            <strong>Lei</strong>
          </div>
          <div>
            <img src={creatorTwo} alt="" />
            <strong>Lucas Poli</strong>
          </div>
          <div>
            <img className="creator-jules" src={creatorThree} alt="" />
            <strong>Jules</strong>
          </div>
        </div>
        <div className="fine-legal">
          {footerLinks.map((item) => (
            <button type="button" key={item.title} onClick={() => setActiveInfo(item)}>
              {item.title}
            </button>
          ))}
        </div>
      </section>
      {activeInfo && (
        <div className="info-modal" role="dialog" aria-modal="true" aria-labelledby="info-title" onClick={() => setActiveInfo(null)}>
          <article onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" type="button" aria-label="Fermer" onClick={() => setActiveInfo(null)}>×</button>
            <p className="kicker">Informations Hattori</p>
            <h2 id="info-title">{activeInfo.title}</h2>
            {activeInfo.sections ? (
              <div className="legal-categories">
                {activeInfo.sections.map((section) => (
                  <section key={section.title}>
                    <h3>{section.title}</h3>
                    <p>{section.text}</p>
                  </section>
                ))}
              </div>
            ) : (
              <p className="modal-copy">{activeInfo.content}</p>
            )}
            <button className="modal-action" type="button" onClick={() => setActiveInfo(null)}>Fermer</button>
          </article>
        </div>
      )}
    </main>
  );
}
