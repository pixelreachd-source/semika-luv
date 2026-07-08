import { Milestone, Note, ChatMemory, GalleryImage, Chapter } from './types';

export const HERO_PORTRAIT = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTnCcYD2GdaevFO-ubUkgiC_o_P2BWqf_3NQ4TbgrUZsiA2yUmWycWesvc5m1ECuxR9Ob6JjKQgPtgnrBM_udGRxEcVQSzqvVsOMFSeSZtx1tcwSv2MWKSxVSTJ0RDSbnH3mH22prxE9qD2sd9L-eHhn-RZ3YltzFI9FP0l2FkCnW42Xxovl0hUD_kbcdTX0krY6U3OM1NB1b2Yr4HIIWWE4Fjub3vMXI139Qv0a_gy8yCGcBIT39-nA';
export const DRAWER_PROFILE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvf30kcMgd6khoqwGYdaHbKZIQy8CMib0nQSLJS4oI_FK1227qCQFlQ7RMBrpdGVssW96UKQUxKIApL4nDLEk66MBiJt6pNl_b4jBo9CewOqrP-A681E9LXQk8YOvHbObPE_QpcaCPJx54xvEmfsBK75cu-B1UjbpH-9adaqbCkUbK2yWTxoPDI8uCW6acf6gu1Waz8iNyySVIPQEY4p5Aqt0KM2SUKSoIAYLBSXjxRSMpTDenxVO8CQ';
export const FEATURED_STORY_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCnKqqBfeVfa-OJnr_ibmGc9QJs0xpAr0mDfsZFPB7e7XXSEBOLDn8us7WFHz1zSVhJst6GiJ4J-h7VEPYCP6EXh59tRBo4p2c4TmANmDwOte17bndQzzypr7RZTsoT_ItH1xFaVcRivx1l1wd8NPHdxFZND28CuFmapxDiG4FabfD6pZu0wmSPaqnVkqjmO_p0D1awefgOvAm0H5qsZkEQCEU6Qi_yOomYBxk4iXraMdb-b_DwuJUHA';
export const DECORATIVE_HANDS = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDudcMNUJ7UC8Pq7edfBp9EH8_iwOYjPzFF4jtFQ0a6lsP13znxLk0W62Ce_QpCnNIhlxbH1h6geWsJ01a8NPUy-JkqpoIZSZSy_vvcZcjkXtaGN35sWZC0rwN4elBAdTxkPdiMNi6GBB08D3LBboY6weCgniUStCsaTAOzLEa5bXAqQjfvPPKS1uit59Py289Vf7LKr2VmZ82-9oZBc5OmM9Tr8O5d0ggD6S9itKp-Cu7Nlro9EZJ4_g';

export const INITIAL_MILESTONES: Milestone[] = [
  {
    id: 'm1',
    title: 'First Coffee',
    date: 'March 2023',
    description: 'That rainy afternoon at the corner cafe where it all began.',
    details: 'A simple rainy Tuesday afternoon. Pratik arrived early, nervous and holding two lavender sprigs. Semika walked in with a dripping pink umbrella and a warm laugh. We talked for four hours straight about acoustic playlists, travel mishaps, and our childhood dreams, completely forgetting our cold lattes.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_3r9I-mkYvJ1nz2EgaSkTOVPtmKRPIa2NTksmZF1y_VcL1nDSdIeNNNzognGJJT7E5XhhKPUTC_5rL1IqY7gf-jLaQFNvNVXzh8sqP_O6oaVQzekIHg5WCYXdC_BUJ6fuwYqUIRLMiXzK6rvxPTYe2xykY7FHj9sF0jF2ahhCsx-teKR3zTssuJaXChGItX_8Po2yY-d4fJv3WDbSfZXhj_Hv2J9YXlonMfh-YVgxjWIGYp315eVzeQ'
  },
  {
    id: 'm2',
    title: 'Summer Getaway',
    date: 'June 2023',
    description: 'Lost in the mountains, but perfectly found together.',
    details: 'Our first weekend road trip to the hills. We missed three wrong exits, our GPS lost signal entirely, and it poured right as we reached the cabin. But cooking pasta on a small camping stove with warm candlelight made it the most romantic night of our lives.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNvepq6cKmUDAxQg6oNqczSYticURh0r_UkaDaFmPZFuerdkT3_A2VGdARan0pDqz-LOkl8CeyYfXVw_KGT4uhxC3q8DdAPPExq7codeuh9nd5xo3KHLNL7PVxFyDJMSUTbyUtXKtquNKVymyD5b3gHuTj9CTbLkWiUXaincmN2BXtPlnN0CCFvR-kYI2ggZIu8qNsllqX6cEyxwA-eMGAkLYy-B3WDLa2dVFurQtR_bUiTSwIqK14kQ'
  },
  {
    id: 'm3',
    title: 'New Chapter',
    date: 'October 2023',
    description: 'Making our first home feel like a sanctuary.',
    details: 'Moving boxes and mismatched furniture. We spent the entire weekend painting the living room walls a cozy off-white, getting paint on our noses, and celebrating on the floor with a shared box of pepperoni pizza and apple cider.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByYebRdlTbD1XXN3JaYp3NgMnws46jj2h34E1MPH8VDvYAYVy6J_egMozxRaBLa8cqbHkMX9z4c0e2v4jIYD7QAVJGxuKLlspp35BSHsKL7hCJDMLj7QknAFgy-ugy00cxDcrXUePqU0N7_fntKQI66R90YccIyp_S-AXqyupDRwwuhyUvRKPfy578Zz_F3kYSbpmLERgjTumQgqOQLbpws0Zs_qvNbcJ7Ykr9D410YMDY-MwNiCrcqw'
  }
];

export const CHAPTERS: Chapter[] = [
  {
    id: 'c1',
    title: 'First Conversation',
    description: 'It started with a simple \'Hello\' and turned into hours of endless laughter under the neon glow of our screens. We found a home in words we never knew we needed.',
    icon: 'chat_bubble',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByYebRdlTbD1XXN3JaYp3NgMnws46jj2h34E1MPH8VDvYAYVy6J_egMozxRaBLa8cqbHkMX9z4c0e2v4jIYD7QAVJGxuKLlspp35BSHsKL7hCJDMLj7QknAFgy-ugy00cxDcrXUePqU0N7_fntKQI66R90YccIyp_S-AXqyupDRwwuhyUvRKPfy578Zz_F3kYSbpmLERgjTumQgqOQLbpws0Zs_qvNbcJ7Ykr9D410YMDY-MwNiCrcqw'
  },
  {
    id: 'c2',
    title: 'Favorite Memories',
    description: 'From the rainy afternoon walks to the quiet dinners where the silence felt like a warm embrace. These are the snapshots of us.',
    icon: 'star'
  },
  {
    id: 'c3',
    title: 'Funny Moments',
    description: 'The inside jokes that only we get, and the clumsy accidents that turned into our favorite stories. Life is better when we\'re laughing together.',
    icon: 'sentiment_very_satisfied'
  },
  {
    id: 'c4',
    title: 'Special Days',
    description: 'Marking our presence in the world, one milestone at a time. Every birthday, every anniversary, every \'first\' is etched into our hearts.',
    icon: 'event'
  },
  {
    id: 'c5',
    title: 'Future Dreams',
    description: 'A cottage in the hills, a library full of books, and a lifetime of sunsets. We\'re building our forever, one dream at a time.',
    icon: 'nightlight'
  }
];

export const STORY_TIMELINE: { id: string; title: string; date: string; summary: string; image?: string }[] = [
  {
    id: 'st1',
    title: '💬 First Message',
    date: 'February 14, 2023',
    summary: 'A simple \'Hey\' that changed everything. We talked until 4 AM about music, life philosophy, and movies.'
  },
  {
    id: 'st2',
    title: '📸 First Selfie',
    date: 'March 10, 2023',
    summary: 'The wind was blowing, we were both shivering on the pier, but the smiles were real.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNvepq6cKmUDAxQg6oNqczSYticURh0r_UkaDaFmPZFuerdkT3_A2VGdARan0pDqz-LOkl8CeyYfXVw_KGT4uhxC3q8DdAPPExq7codeuh9nd5xo3KHLNL7PVxFyDJMSUTbyUtXKtquNKVymyD5b3gHuTj9CTbLkWiUXaincmN2BXtPlnN0CCFvR-kYI2ggZIu8qNsllqX6cEyxwA-eMGAkLYy-B3WDLa2dVFurQtR_bUiTSwIqK14kQ'
  },
  {
    id: 'st3',
    title: '🎂 Birthdays',
    date: 'May & September',
    summary: 'Celebrating another year of life and a beautiful year of us together. Cakes, candles, handwritten letters, and cozy vibes.'
  },
  {
    id: 'st4',
    title: '🎉 Special Dates',
    date: 'Year Round',
    summary: 'Our first trip out of town, our first fancy anniversary dinner, and the soft day we finally said \'I love you\' by the lake.'
  },
  {
    id: 'st5',
    title: '❤️ Favorite Moments',
    date: 'Every Single Day',
    summary: 'The small things: morning coffee, shared lo-fi playlists, walking home under autumn leaves, and the feeling of home in each other.'
  }
];

export const INITIAL_NOTES: Note[] = [
  {
    id: 'n1',
    content: 'Thank you for making every day feel like a Sunday morning. I love you.',
    author: 'S',
    date: 'Jul 2026',
    rotation: -2
  },
  {
    id: 'n2',
    content: 'Can\'t wait for our next adventure. The world is better with you by my side.',
    author: 'P',
    date: 'Jul 2026',
    rotation: 3
  },
  {
    id: 'n3',
    content: 'You always make ordinary days feel special.',
    author: 'P',
    date: 'Jun 2026',
    rotation: -3
  },
  {
    id: 'n4',
    content: 'I love the way you laugh. It\'s my favorite symphony.',
    author: 'P',
    date: 'May 2026',
    rotation: 2
  },
  {
    id: 'n5',
    content: 'My favorite place is inside your hug. That\'s where home is.',
    author: 'P',
    date: 'Apr 2026',
    rotation: -4
  },
  {
    id: 'n6',
    content: 'Thinking of that rainy afternoon coffee we shared. Forever wouldn\'t be enough.',
    author: 'P',
    date: 'Mar 2026',
    rotation: 2.5
  }
];

export const CHAT_MEMORIES: ChatMemory[] = [
  {
    id: 'cm1',
    title: '"Thinking about you always..."',
    category: 'cute',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWpZD9SMPJkgQxb_wLBEhcn5s9pHo5YW224yfyrfuVk-5F8ifuJ_2TU9QokG28pMr3BW0DQRWUojHsOV2DkoBwDUghN_wnSHGh0ejpuJpEP-MgN9QWcUhU7KH6lZcG-NFd9m0SMUzRQyfXR7Hr7LsGWOBIhqAw03l2ViM45OE_oL0c2CIgAdjQRtrz47b9WNh80mP4LsU1zU-LVN5EoAFeTzRwHiyxsZoesSCUwDShCngyTU3XiLEVTg',
    subtitle: 'Cute conversations'
  },
  {
    id: 'cm2',
    title: 'The popcorn incident.',
    category: 'funny',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-p4wH8-fp5n3pP9eXM28tE_TifOHWbH3FnHKsqTOnma9UVYcBrUJZzaxsRSac0oONJbLhWBLfqheyepWsyzdlJnf7Ktfiwsoq83mFc0arG9moMCbTIyGOFr5SXOoCqrGEYIQcHiokWOndRYYhP6KMSlugH3Do9kSmewe0ZNgqcHB3nnatVR4ehU1o6hVEvhbvlhRwlht3nr9JrMEU9xly20ypS5rsYwqAQjtkHVBkwX7j0b6iq1B7iA',
    subtitle: 'Funny moments'
  },
  {
    id: 'cm3',
    title: 'That long night talk.',
    category: 'emotional',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9HYiBzH01bHOI0a656r_JpSJa6Q1qU9uP75_4SusPF4Ftdp7Qb2qCYggJCnQ5u5GSJupIsDwm2fe4kCecHfqt8irOPNr1MI6AGa_YsoE_SgHWU4fgOWYD49TBh6EKc2-pDFnW4jkOeNdPNLPS9EX12srw-4uDh8Al9TpJQy0Vjq0QWQOX5HjXcYZTAk3E4oOmD1izHDlTeHHSUra3wCwa6pUxKNwUYmagrphn0MUOtXu0tIKsDq2zqA',
    subtitle: 'Late night deep talks'
  },
  {
    id: 'cm4',
    title: '3:00 AM thoughts.',
    category: 'latenight',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhRXinaQsRLOsGNO0Yj7lMqIZVfNQDrzCSQVLPO0deHKEU_sGy9NCiB7SkThwDGDUnlTsLjprq4IciVbVNZWrqdochnK-5ogTkaMSTWqsz3C7pQOLz02zNU0OtkDK3Zf6FeYUDuL5gzpILAmUIgrS5WL2u24ba5o9PDyOEpDI9EG_gX_bSE9Qa-2atXo1WtA_FNlB6mWX97Q2EuvGPsfu6cijBh-0-Trp3vLKuSQc06lgGHcUnjY0FbA',
    subtitle: 'Nostalgic messages'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'g1',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEO7CPakUbGaginu1Pd0AzaH_uFxL-LFJI0zgsgveGxfrjL9s3PbzntpSmJ6QPrDnmcVO0FafJ_hkKbRGzcqyJkouk913WWDgwkdQgBE5M2CSseSwPTfV-5NlIKU6eH8vpZaKT7cqxCdEk0oq58wLIeINxJg7P4aAntcbYHbIpaGEeZGoDUR0CkTxMOnSGlygX7L-SSfG3Fk6zZOlfN3tdUPE-Dl975e4gSDkI51MekRLT9zPWvkx85w',
    description: 'A breathtaking sunset photo of Semika and Pratik holding hands by the ocean, casting a romantic silhouette in a warm, misty twilight.',
    aspect: 'square'
  },
  {
    id: 'g2',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArknIvwGHc0NtS5KgrqK6vVDvh1jD4VFGbAG63EU66sLzJOd7neD6mSd018QSLIwcjpIHmRxueaw9KFA2v-BUaF7HFYxkC33e5QfoMKOCnka2Ugd0ZqNsURUlKXNhyr3V3vlKChsPyVehzUtvh6ndUYblvUYyFCGk6AXV-6aglazY41KS1kV984WzBCJ6rkAgMihGmB-J1rF8HWQo6v9czOoOxVIyYFBjm0IO3b8DRAdyR2rZGHptI2Q',
    description: 'A beautiful candid black-and-white moment of Semika and Pratik laughing heartily at a rustic neighborhood cafe table, showing true happiness.',
    aspect: 'portrait'
  },
  {
    id: 'g3',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_3r9I-mkYvJ1nz2EgaSkTOVPtmKRPIa2NTksmZF1y_VcL1nDSdIeNNNzognGJJT7E5XhhKPUTC_5rL1IqY7gf-jLaQFNvNVXzh8sqP_O6oaVQzekIHg5WCYXdC_BUJ6fuwYqUIRLMiXzK6rvxPTYe2xykY7FHj9sF0jF2ahhCsx-teKR3zTssuJaXChGItX_8Po2yY-d4fJv3WDbSfZXhj_Hv2J9YXlonMfh-YVgxjWIGYp315eVzeQ',
    description: 'A peaceful morning setting of two beautiful ceramic coffee cups sitting side-by-side on a heavy wooden plank with a small glass jar of wildflowers.',
    aspect: 'square'
  },
  {
    id: 'g4',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5RzcMy938UUSLDz561eE_rK5pc_96HFOhhiUQQikC2Ups8dY9f0Jx9Y8J0OZAjn4hsW-J987B_9VDEDfRmYfz37dK-poNHy-L9C4RzlN4N5yJ5NaLXizRo5UPwuzvT1zTgkZIoabSGjXRDwVQbVsMavskSMuxLjeQ6Po-4huYRp2xIIlYfZ02kTvC6PqwJh4tWqkbim6DlAmipc1GMXUSjoX19XFHAWJUpIYegqW4HbEAWLIwpeu_vg',
    description: 'Walking together hand-in-hand through a beautiful pine forest, with glorious sunbeams filtering through the tall trees like a fairytale.',
    aspect: 'span-2'
  }
];
