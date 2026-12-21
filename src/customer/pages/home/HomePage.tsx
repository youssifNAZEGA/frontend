import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, CheckCircle, Headphones } from 'lucide-react';
import { cn } from '@/shared/lib/utils';

const categories = [
  {
    name: 'Prêt-à-Porter',
    count: '48 Pièces Disponibles',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDBblX8KmPcqtuLHlxJLv_wMF-oAafmhn3X7wOMf-5E64MI61wIIqHxZWjWnwx0WyrF6eF1Szo4C-Oh4p3SCfVbiYxYef4o8fgSf3xL0qjlkhvmsaI0HVA38qxE0fLoDmMmSPckfBGC9EIuz4ASoZvWZK9tOAZEq9Tfq9KFQ-Qya_MvIwa-iYTULlbeRmsim2Zi3QK3lixlw103-GibV0lwoQPPCfmLc4fb5yG91dC5kTvPaeIJM5VecR776MdmvLvdGEQVnfmyyENY',
  },
  {
    name: 'Maroquinerie',
    count: '16 Pièces Disponibles',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC1-4rEoE6bFP7LfdWoc6ey2pKkz4wlxEF0KIzAGz5OeWcFj9OoPAl3LEDdjI8n2DZSeCdQmQNtFiShppE2GV9CvYUJ8GcKZ5Ronyu8kLQKT7ZPGt-e77lduDMG020Uk3eDzhHzZmf0IJmYsPnJqWe7STv0qWxM3_mrqrM-jo0ojjlYzdr1i_sq6xFQr6iJJLqZmMECe60616Ze1aOSBS1IK-tJr9EfX3JOBiIF6cxACr70cJts6bF9lItZGTRw26dKJGNLOq72JJY8',
  },
  {
    name: 'Chaussures & Sneaker',
    count: '22 Pièces Disponibles',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCb0u4-_jm428x6Od_5u6QVe6-T1IbIs2ZqTzZdLLArKwfRRX0Cbg_LO9XZHKwIi8i8FL-iL3wprIdz4tp-iqkXzOmtR95agjsrc6OR8ZrqtpFdSfNrreCaSJs-AxAimXRbc4z1lPo2u2QNp3-NtTAXPyBQY0g0SxaQalOcnhZX6EmlkaYiH0eFy05l1J-0KsCwOthtIZZbYdy-ODryUK_ZRGmCNwvxrxIzgo2JAtPT2223nSGxGfpjDYucXPLauqmr8l6T1ZICl-YM',
  },
  {
    name: 'Accessoires Minimalistes',
    count: '31 Pièces Disponibles',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCu0Nr_WS0JtEpXQHH1rPrZNJC0juqs5Ya9R0EHejTS6n2Zu3N5ZJtk1ZKvfnOzFRfOFm7GsE-sC3tRsFEQvUiJCAzNqK4dJLG5Fo4k7HzLkV5jfpl3KmQt4D-LdWQ5WT9sfXB8RUg4GaAXyhpafy6Zfc82u-SPF8xEi6Jtbne8WZLrPAprOuPIeMt37VEGZERvDpFig0dXAPOi8ChmbPwcsQNInBTUwb8dLCd9ir0LO4jkZb78sltIJDcfTSirvty108zFOGLhQiaQ',
  },
];

const valueProps = [
  {
    icon: Truck,
    title: 'Livraison Express & Suivie',
    description: 'Expédition en 24 à 48h partout avec numéro de tracking précis.',
  },
  {
    icon: ShieldCheck,
    title: 'Paiement Sécurisé',
    description: 'Compatible PayDunya, Cartes Bancaires et Wave avec cryptage 256-bit.',
  },
  {
    icon: CheckCircle,
    title: 'Authenticité Garantie 100%',
    description: 'Créations originales certifiées avec traçabilité et finitions main.',
  },
  {
    icon: Headphones,
    title: 'Service Client Dédié 7j/7',
    description: 'Conseillers spécialisés joignables via WhatsApp et messagerie directe.',
  },
];

const featuredProducts = [
  {
    badge: 'Nouveau',
    badgeVariant: 'default' as const,
    category: 'Prêt-à-Porter',
    name: 'Veste Structurée Laine Noire',
    price: '68 000 FCFA',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBv4ikqksf_ClF07664Tmplk0ngOvO5hOE3qJvCdp--dKKxXsOxFdzvkvfHPZ_NL_qSGwTjsUKS-Kb05uQozbPPTZyZ3i5dOZ0AxRCKTZT63KqmS1Gi2A7w5hP0ZY45Xy_YVphXeSb9WX6V2PXUc4dUmMPZ9V3iRhS3JyRPbLDoGD-Wq08wM4KK24oirSHsggwNVPmXD_vZucwZQlSw8nO91mUcOOb899RpGke5WGbteyfFr7PIZ1EDMhC477J45cI8W56MV16_Lm69',
  },
  {
    badge: 'Édition Limitée',
    badgeVariant: 'primary' as const,
    category: 'Pantalons & Bas',
    name: 'Pantalon Tailleur Minimal',
    price: '42 000 FCFA',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDplJs-fO-rYbbEO0GwlxpwJSNTxc7NurWVR4j1kDmHHlrc4Ybjlzzp2o-TGMmqgmTgeOfz3JO1XeRrpvoKh5Fv51_K0Lsd208b40bEegD0VmSrSMZ1efalbDs6vvwcPI3zsYvHrYcwrdsm09XRcYNHN87CJvV8iybEuR4NGuidcU_WvLKkm3tNN-YMOXViBCFuPZRtj_4_qOThhaCFAkwoTpn4nOVq9iQxQCSVJG8TbTIWY3H3pZZr9xeIY9rHAUjByhcfX4-k-iqS',
  },
  {
    badge: 'Nouveau',
    badgeVariant: 'default' as const,
    category: 'Maroquinerie',
    name: 'Sac Cabas Cuir Grainé',
    price: '55 000 FCFA',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD6QZlyR7fm6CBGC-MClMJSc8hthJMg45BMRgcd-JeD5fGw0sZlkzKZjeSIrTTii_And212EPxO5QlbppPzC62stKeKde0LfJUQMkp_cTH-Nq20rn8LWHJLfji0KP2wW5vcMKXe2sFaA-z3BjdNM5NAyGbFK6cutxsAaOVR2Br5eoCTjga5Y0WHeazqBls43EX_siidqxImiGFffRoVd4UqQMcBHDI3tz0HbiQUE49y8nOU5MLEuZmTQ7l75M-62XGOOk0-73LRUjUs',
  },
  {
    badge: 'Édition Limitée',
    badgeVariant: 'primary' as const,
    category: 'Chaussures',
    name: 'Sneakers Monochrome V1',
    price: '49 000 FCFA',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBHorc4kVewmVOnhkOaMDe0kCs74nrVE1MNkwwMVSulxLZ10ENd1G3H5M6X9-re3zKm23367x0BTkFlU2S3DJSmkDyqdKzzWIVbUDJJk-Pn6zydL3gk6zViAuIEXYqmWknjBdhxnEokLOMtOob9OB6xMrom7vgsZMC19azmCgKr5hdjy-bahBjmgJgt3s_pdqe_ixAo1Z3YtrEJT8UdqNuMIVpF3qulzj_bam8Ilz6QDVLdjcSL7DOvZ-0cJE2A4v-yRZZGdHB8AStL',
  },
];

export default function HomePage() {
  return (
    <div className="bg-surface-default text-text-primary">
      {/* === HERO SECTION === */}
      <section className="max-w-[1320px] mx-auto px-6 py-8 md:py-14">
        <div className="border border-border-default rounded-xl bg-surface-subtle overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Hero Content */}
          <div className="lg:col-span-6 p-8 md:p-14 lg:p-16 flex flex-col justify-center gap-6">
            <div className="inline-flex items-center gap-2 w-fit px-3 py-1 bg-surface-default border border-border-default rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
              <span className="font-label-sm text-label-sm tracking-wider uppercase text-text-secondary font-medium">
                Capsule Monochrome Hiver 2025
              </span>
            </div>
            <h1 className="text-display font-display text-text-primary tracking-tight">
              L'ESSENCE DU STYLE CONTEMPORAIN
            </h1>
            <p className="text-body-lg font-body-lg text-text-secondary max-w-lg leading-relaxed">
              Découvrez notre collection capsule exclusive, conçue avec une
              précision artisanale, des lignes architecturales pures et des
              matières durables certifiées.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/catalogue"
                className="px-6 py-3.5 bg-primary text-on-primary rounded-lg text-button font-button tracking-wide hover:opacity-90 transition-opacity"
              >
                Explorer le catalogue
              </Link>
              <Link
                to="#capsule"
                className="px-6 py-3.5 bg-surface-default border border-border-default text-text-primary rounded-lg text-button font-button tracking-wide hover:border-border-strong hover:bg-surface-subtle transition-colors"
              >
                Découvrir la capsule
              </Link>
            </div>
          </div>

          {/* Hero Visual Asset */}
          <div className="lg:col-span-6 h-[400px] lg:h-[580px] relative border-t lg:border-t-0 lg:border-l border-border-default bg-surface-default">
            <img
              className="w-full h-full object-cover object-center"
              alt="Editorial fashion photography"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOVPbGQDduq04mI5rjbxiLBwdUQ8XFDZ5CKz2ycCiKInDGi7aCgtE1ok8OHLJM9rYvYBcOmHpBbqJM1lbDPridVvjkO78sgkA1DXPec1aStzOtxPJV37NYrPL42zWGSy7V5Zp0qo1B_dkUsBhR6_hRV6X4OZdF_0TrVw2SCY_K8y5BscBWvQeqHb1o3tuZbnVPP1RTNn0Ctt9JnAN1-PnvvBKzjkJoRk2uWjgGhqfG_hVyWT3QMK7BdaeS1S09YyU5IvqCrfqy5aAH"
            />
          </div>
        </div>
      </section>

      {/* === VALUE PROPOSITION / TRUST BAR === */}
      <section aria-label="Engagements et Garanties" className="max-w-[1320px] mx-auto px-6 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {valueProps.map((vp, i) => (
            <div key={i} className="p-5 border border-border-default rounded-lg bg-surface-default flex items-start gap-4">
              <vp.icon className="text-[24px] text-primary shrink-0 mt-0.5" />
              <div>
                <h2 className="text-headline-xs font-headline-xs text-text-primary mb-1">
                  {vp.title}
                </h2>
                <p className="text-body-md font-body-md text-text-secondary leading-snug">
                  {vp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* === CURATED CATEGORY SHOWCASE === */}
      <section className="max-w-[1320px] mx-auto px-6 py-12">
        <div className="flex items-end justify-between mb-8 border-b border-border-default pb-4">
          <div>
            <span className="text-label-sm font-label-sm tracking-wider uppercase text-text-secondary">
              Exploration
            </span>
            <h2 className="text-headline-lg font-headline-lg text-text-primary mt-1">
              Catégories Emblématiques
            </h2>
          </div>
          <Link
            to="#all-categories"
            className="hidden sm:inline-flex items-center gap-1 text-button font-button text-primary hover:text-text-secondary transition-colors"
          >
            Toutes les rubriques
            <ArrowRight className="text-[16px]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <Link
              key={i}
              to="#"
              className="group block border border-border-default rounded-lg overflow-hidden bg-surface-default transition-all duration-200"
            >
              <div className="h-80 overflow-hidden relative bg-surface-subtle">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  alt={cat.name}
                  src={cat.image}
                />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="p-4 flex items-center justify-between border-t border-border-default">
                <div>
                  <h3 className="text-headline-xs font-headline-xs text-text-primary">
                    {cat.name}
                  </h3>
                  <span className="text-label-sm font-label-sm text-text-secondary">
                    {cat.count}
                  </span>
                </div>
                <span className="material-symbols-outlined text-[20px] text-text-primary group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* === FEATURED PRODUCTS CATALOG === */}
      <section className="max-w-[1320px] mx-auto px-6 py-12" id="catalogue">
        {/* Section Header & Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-border-default pb-6">
          <div>
            <span className="text-label-sm font-label-sm tracking-wider uppercase text-text-secondary">
              Catalogue Rigoureux
            </span>
            <h2 className="text-headline-lg font-headline-lg text-text-primary mt-1">
              Sélection en Vedette
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button className="px-4 py-2 rounded-full text-label-sm font-label-sm font-semibold bg-primary text-on-primary">
              Tous les produits
            </button>
            <button className="px-4 py-2 rounded-full text-label-sm font-label-sm font-medium bg-surface-subtle text-text-secondary border border-border-default hover:border-border-strong hover:text-text-primary transition-colors">
              Meilleures Ventes
            </button>
            <button className="px-4 py-2 rounded-full text-label-sm font-label-sm font-medium bg-surface-subtle text-text-secondary border border-border-default hover:border-border-strong hover:text-text-primary transition-colors">
              Nouveautés
            </button>
            <button className="px-4 py-2 rounded-full text-label-sm font-label-sm font-medium bg-surface-subtle text-text-secondary border border-border-default hover:border-border-strong hover:text-text-primary transition-colors">
              Exclusivités
            </button>
          </div>
        </div>

        {/* Product Grid (4 columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, i) => (
            <article
              key={i}
              className="group bg-surface-default border border-border-default rounded-lg overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Image Box with Badge & Wishlist */}
                <div className="relative h-96 bg-surface-subtle overflow-hidden">
                  <img
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    alt={product.name}
                    src={product.image}
                  />
                  <span
                    className={cn(
                      'absolute top-3 left-3 px-2.5 py-1 rounded-full text-label-sm font-label-sm font-semibold border',
                      product.badgeVariant === 'primary'
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-default/90 backdrop-blur-sm text-text-primary border-border-default'
                    )}
                  >
                    {product.badge}
                  </span>
                  <button
                    aria-label="Ajouter aux favoris"
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-surface-default border border-border-default flex items-center justify-center text-text-primary hover:bg-surface-subtle transition-colors"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[18px]">favorite</span>
                  </button>
                </div>
                {/* Product Details */}
                <div className="p-4">
                  <span className="text-label-sm font-label-sm text-text-secondary uppercase tracking-wider block mb-1">
                    {product.category}
                  </span>
                  <h3 className="text-headline-xs font-headline-xs text-text-primary line-clamp-1 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-body-lg font-body-lg font-bold text-text-primary">
                    {product.price}
                  </p>
                </div>
              </div>
              {/* Card Footer Quick Add */}
              <div className="p-4 pt-0">
                <button
                  className="w-full py-2.5 px-4 bg-surface-subtle hover:bg-primary hover:text-on-primary border border-border-default rounded-lg text-button font-button transition-colors flex items-center justify-center gap-2"
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                  Ajouter au panier
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Catalogue Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/catalogue"
            className="inline-flex items-center gap-3 px-8 py-3.5 bg-surface-default border border-border-strong hover:border-primary text-text-primary rounded-lg text-button font-button transition-colors"
          >
            <span>Voir tout le catalogue (117 produits)</span>
            <ArrowRight className="text-[18px]" />
          </Link>
        </div>
      </section>

      {/* === EDITORIAL / BRAND STORY SPOTLIGHT === */}
      <section className="max-w-[1320px] mx-auto px-6 py-12">
        <div className="border border-border-default rounded-xl bg-surface-subtle overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Visual Column */}
          <div className="lg:col-span-6 h-[420px] lg:h-auto relative bg-surface-default">
            <img
              className="w-full h-full object-cover object-center"
              alt="Editorial portrait"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuhYGvUL_7E5MjStRW78JYeb3hXAjCxNuyKUVBBbqILERTeXPIbQ4BtlX3aPeFeCdJc_kdyHsDd1RgIoPWydsB-ihXBevLF2PXfH57cwIH6wb_hBu5GJxvf00rioRLYOvhLdS0YQiC0ihWxJM43rhbX_RT_04HyLZ2VKjiiygXK69g_dtKT-XuqiRUXhYjv6zXRyd5UQFZJZe8ad5JLWfG4AyRYCUh0BXlfpOrV4IODcWL90B2rFgcKk1OfQciQoiGxCF4w_qSQdMQ"
            />
          </div>
          {/* Narrative Column */}
          <div className="lg:col-span-6 p-8 md:p-14 flex flex-col justify-center gap-6">
            <div>
              <span className="text-label-sm font-label-sm tracking-wider uppercase text-text-secondary font-semibold">
                Manifeste & Artisanat
              </span>
              <h2 className="text-headline-lg font-headline-lg text-text-primary mt-2">
                La Clarté avant la Décoration
              </h2>
            </div>
            <p className="text-body-md font-body-md text-text-secondary leading-relaxed">
              Chez <strong className="text-text-primary">BOMBAA</strong>, chaque
              ligne a sa fonction. Nous rejetons le superflu pour nous
              concentrer sur l'essentiel : des coupes impeccables, une
              sélection rigoureuse de tissus durables et une longévité sans
              concession.
            </p>
            <p className="text-body-md font-body-md text-text-secondary leading-relaxed">
              Notre production suit un rythme mesuré, privilégiant des
              micro-séries limitées afin d'éradiquer tout gaspillage textile.
              C'est la rencontre d'un modernisme radical et d'une transparence
              absolue sur nos prix et ateliers partenaires.
            </p>
            <div className="pt-2">
              <Link
                to="#about"
                className="inline-flex items-center gap-2 text-button font-button text-primary hover:opacity-75 transition-opacity underline underline-offset-4"
              >
                Découvrir notre charte d'authenticité
                <ArrowRight className="text-[16px]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* === NEWSLETTER / VIP CLUB SECTION === */}
      <section className="max-w-[1320px] mx-auto px-6 py-14">
        <div className="border border-border-default rounded-xl bg-surface-default p-8 md:p-14 text-center max-w-3xl mx-auto flex flex-col items-center gap-4">
          <span className="material-symbols-outlined text-[32px] text-primary">mail</span>
          <h2 className="text-headline-lg font-headline-lg text-text-primary">
            Rejoignez le Cercle Privé BOMBAA
          </h2>
          <p className="text-body-md font-body-md text-text-secondary max-w-lg leading-relaxed">
            Accédez en avant-première aux capsules limitées, invitations aux
            ventes privées et actualités éditoriales de la marque.
          </p>
          <form
            className="w-full max-w-md flex flex-col sm:flex-row gap-3 pt-2"
            onSubmit={(e) => {
              e.preventDefault();
              alert('Bienvenue dans le cercle BOMBAA.');
            }}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Adresse e-mail
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Entrez votre adresse email..."
              required
              className="flex-1 px-4 py-3 bg-surface-subtle border border-border-default rounded-lg text-body-md font-body-md text-text-primary placeholder:text-text-disabled focus:border-primary focus:outline-none transition-colors"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-primary text-on-primary rounded-lg text-button font-button whitespace-nowrap hover:opacity-90 transition-opacity"
            >
              Rejoindre l'univers
            </button>
          </form>
          <span className="text-label-sm font-label-sm text-text-disabled">
            Sans spam. Désinscription possible en un clic à tout instant.
          </span>
        </div>
      </section>
    </div>
  );
}
