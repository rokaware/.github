<script setup lang="ts">
interface NavLink {
  label: string
  href: string
  external?: boolean
}

interface ProductLink {
  name: string
  href: string
}

const navigation: NavLink[] = [
  { label: 'Contact', href: 'mailto:hello@rokaware.com' },
]

const products: ProductLink[] = [
  { name: 'Netzo', href: 'https://netzo.ai' },
]

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'rokaware',
  legalName: 'Rokaware SAPI de CV',
  url: 'https://rokaware.com',
  logo: 'https://rokaware.com/logos/rokaware-logo-light.svg',
  email: 'hello@rokaware.com',
  description: 'Technological solutions for real-world problems.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Monterrey',
    addressCountry: 'MX',
  },
  brand: [
    {
      '@type': 'Brand',
      name: 'Netzo',
      url: 'https://netzo.ai',
    },
  ],
}

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(organizationSchema),
    },
  ],
})
</script>

<template>
  <div class="page">
    <header class="bar">
      <nav aria-label="Primary">
        <ul class="links">
          <li v-for="item in navigation" :key="item.label">
            <a
              class="link"
              :href="item.href"
              :target="item.external ? '_blank' : undefined"
              :rel="item.external ? 'noopener noreferrer' : undefined"
            >
              {{ item.label }}
            </a>
          </li>
        </ul>
      </nav>
    </header>

    <main class="hero">
      <img
        class="symbol"
        src="/logos/rokaware-symbol-light.svg"
        alt="rokaware"
        width="56"
        height="56"
      >
      <h1 class="statement">
        <strong>rokaware</strong> builds technological solutions for real-world problems
      </h1>
    </main>

    <footer class="bar">
      <nav class="footer-group" aria-label="Products">
        <ul class="links">
          <li v-for="product in products" :key="product.name">
            <a
              class="link"
              :href="product.href"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{{ product.name }}</span>
              <span class="product-arrow" aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </nav>
    </footer>
  </div>
</template>
