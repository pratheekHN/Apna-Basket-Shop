import { Facebook, Youtube, Linkedin, Instagram, Github } from 'lucide-react';
import React from 'react';
const socialLink = [
    {
        title: "Facebook",
        href: "https://www.facebook.com/apnabasketshop",
        icon: <Facebook className='w-5 h-5' />
    },
    {
        title: "YouTube",
        href: "https://www.youtube.com/apnabasket",
        icon: <Youtube className='w-5 h-5' />
    },
    {
        title: "LinkedIn",
        href: "https://www.linkedin.com/company/apnabasket",
        icon: <Linkedin className='w-5 h-5' />
    },
    {
        title: "Instagram",
        href: "https://www.instagram.com/apnabasket",
        icon: <Instagram className='w-5 h-5' />
    },
    {
        title: "GitHub",
        href: "https://github.com/apnabasket",
        icon: <Github className='w-5 h-5' />
    },
]

export default socialLink;
