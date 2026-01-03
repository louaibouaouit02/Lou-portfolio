// src/data/projects.js

import lab1 from '../assets/images/lab1.png';
import lab2 from '../assets/images/lab2.jpg';
import lab3 from '../assets/images/lab3.jpg';
import lab4 from '../assets/images/lab4.jpg';
import lab5 from '../assets/images/lab5.jpg';
import lab6 from '../assets/images/lab6.jpg';
import lab7 from '../assets/images/lab7.jpg';

const projects = [
  {
    id: 1,
    title: "Lab 1: HTML & CSS Basics",
    description: "Exercises to structure and style web pages with HTML and CSS.",
    image: lab1, 
    technologies: ["HTML", "CSS"],
    metrics: "Beginner level",
    demoUrl: "https://example.com/lab1",
    githubUrl: "https://github.com/louaibouaouit02/caw-labs/tree/main/Lab1/lab-exo3"
  },
  {
    id: 2,
    title: "Lab 2: Git & GitHub/GitLab",
    description: "Learn Git basics and push your projects to GitHub/GitLab.",
    image: lab2,
    technologies: ["Git", "GitHub"],
    metrics: "Version Control Practice",
    demoUrl: "https://example.com/lab2",
    githubUrl: "https://github.com/yourusername/lab2-git"
  },
  {
    id: 3,
    title: "Lab 3: Node.js & NPM",
    description: "Basic Node.js scripts, modules, and NPM package usage.",
    image: lab3,
    technologies: ["Node.js", "NPM", "JavaScript"],
    metrics: "Server-side JS",
    demoUrl: "https://example.com/lab3",
    githubUrl: "https://github.com/yourusername/lab3-nodejs"
  },
  {
    id: 4,
    title: "Lab 4: Unit Testing with Jest",
    description: "Learn Jest and test your JavaScript modules.",
    image: lab4,
    technologies: ["Jest", "Testing", "JavaScript"],
    metrics: "Unit testing",
    demoUrl: "https://example.com/lab4",
    githubUrl: "https://github.com/yourusername/lab4-jest"
  },
  {
    id: 5,
    title: "Lab 5: React Components",
    description: "Build interactive React components and handle events.",
    image: lab5,
    technologies: ["React", "JavaScript", "HTML", "CSS"],
    metrics: "Front-end Practice",
    demoUrl: "https://example.com/lab5",
    githubUrl: "https://github.com/yourusername/lab5-react"
  },
  {
    id: 6,
    title: "Lab 6: Advanced JS Concepts",
    description: "Work on advanced JavaScript concepts and patterns.",
    image: lab6,
    technologies: ["JavaScript", "ES6+", "Async"],
    metrics: "Intermediate",
    demoUrl: "https://example.com/lab6",
    githubUrl: "https://github.com/yourusername/lab6"
  },
  {
    id: 7,
    title: "Lab 7: Full Stack Project",
    description: "Combine front-end and back-end skills to build a full-stack project.",
    image: lab7,
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    metrics: "Advanced",
    demoUrl: "https://example.com/lab7",
    githubUrl: "https://github.com/yourusername/lab7"
  }
];

export default projects;
