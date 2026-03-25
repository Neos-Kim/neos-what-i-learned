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
    ],

    sidebar: {
      '/docker/': [
        {
          text: 'Docker',
          collapsed: true,
          items: [
            { text: 'Trajectory', link: '/docker/trajectory' },
            { text: "Unit 1: Docker Basics",
              collapsed: true,
              items: [
                { text: 'Lesson 1.1', link: '/docker/lesson-1-1' },
                { text: 'Lesson 1.2', link: '/docker/lesson-1-2' },
                { text: 'Lesson 1.3', link: '/docker/lesson-1-3' },
                { text: 'Lesson 1.4', link: '/docker/lesson-1-4' },
                { text: 'Lesson 1.5', link: '/docker/lesson-1-5' }
              ]
            },
            { text: "Unit 2: Building Images",
              collapsed: true,
              items: [
                { text: 'Lesson 2.1', link: '/docker/lesson-2-1' },
                { text: 'Lesson 2.2', link: '/docker/lesson-2-2' },
                { text: 'Lesson 2.3', link: '/docker/lesson-2-3' },
                { text: 'Lesson 2.4', link: '/docker/lesson-2-4' },
                { text: 'Lesson 2.5', link: '/docker/lesson-2-5' }
              ]
            },
            { text: "Unit 3: Data Persistance",
              collapsed: true,
              items: [
                { text: 'Lesson 3.1', link: '/docker/lesson-3-1' },
                { text: 'Lesson 3.2', link: '/docker/lesson-3-2' },
                { text: 'Lesson 3.3', link: '/docker/lesson-3-3' },
                { text: 'Lesson 3.4', link: '/docker/lesson-3-4' },
                { text: 'Lesson 3.5', link: '/docker/lesson-3-5' }
              ]
            },
	    { text: "Unit 4: Docker Networks",
              collapsed: true,
              items: [
                { text: 'Lesson 4.1', link: '/docker/lesson-4-1' },
                { text: 'Lesson 4.2', link: '/docker/lesson-4-2' },
                { text: 'Lesson 4.3', link: '/docker/lesson-4-3' },
                { text: 'Lesson 4.4', link: '/docker/lesson-4-4' },
                { text: 'Lesson 4.5', link: '/docker/lesson-4-5' }
              ]
            }
          ]
        }
      ],
      '/gamearch/': [
        {
          text: 'Multiplayer Architecture',
          collapsed: false,
          items: [
            {text: 'Trajectory', link: '/gamearch/trajectory'},
            {
              text: 'Unit 1: Foundations of Network Games',
              collapsed: true,
              items: [
                {text: 'Lesson 1.1', link: '/gamearch/lesson-1-1'},
                {text: 'Lesson 1.2', link: '/gamearch/lesson-1-2'},
                {text: 'Lesson 1.3', link: '/gamearch/lesson-1-3'},
              ]
            }
          ]
        }

      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Neos-Kim' },
      { icon: 'bluesky', link: 'https://bsky.app/profile/neos-kim.online' },
      { icon: 'telegram', link: 'https://t.me/neos_kim' },
    ]
  }
})
