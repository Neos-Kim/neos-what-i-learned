import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Neos - What I Learned",
  description: "My stockpile of byte-sized (yes, it's a pun) lessons on analytics and coding",
  base: '/neos-what-i-learned/',
  appearance: 'dark',

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Modules', link: '/modules' },
      { text: 'Docker', link: '/docker/trajectory' }
    ],

    sidebar: {
      '/docker/': [
        {
          text: 'Docker',
          collapsed: false,
          items: [
            { text: 'Trajectory', link: '/docker/trajectory' },
            { text: 'Lesson 1.1', link: '/docker/lesson-1-1' },
            { text: 'Lesson 1.2', link: '/docker/lesson-1-2' },
            { text: 'Lesson 1.3', link: '/docker/lesson-1-3' },
            { text: 'Lesson 1.4', link: '/docker/lesson-1-4' },
            { text: 'Lesson 1.5', link: '/docker/lesson-1-5' },
            { text: 'Lesson 2.1', link: '/docker/lesson-2-1' },
            { text: 'Lesson 2.2', link: '/docker/lesson-2-2' },
            { text: 'Lesson 2.3', link: '/docker/lesson-2-3' },
            { text: 'Lesson 2.4', link: '/docker/lesson-2-4' },
            { text: 'Lesson 2.5', link: '/docker/lesson-2-5' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Neos-Kim' }
    ]
  }
})
