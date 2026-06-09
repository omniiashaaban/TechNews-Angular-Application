// about.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-aboutComponant',
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponant {

  topics = [
    { icon: '🤖', title: 'Artificial Intelligence', desc: 'From LLMs to robotics — we cover the full AI landscape.' },
    { icon: '💻', title: 'Web Development', desc: 'Frameworks, tools, and best practices for modern web dev.' },
    { icon: '🎨', title: 'Design', desc: 'UI/UX trends, design systems, and creative tools.' },
    { icon: '🔒', title: 'Cybersecurity', desc: 'Threats, vulnerabilities, and how to stay protected.' },
    { icon: '📱', title: 'Mobile', desc: 'iOS, Android, and cross-platform development.' },
    { icon: '☁️', title: 'Cloud & DevOps', desc: 'Infrastructure, deployment, and scalability.' },
  ];

  team = [
    { initials: 'OS', name: 'Omnia Shaaban', role: 'Full Stack Developer — .NET & Angular' },
  ];
}