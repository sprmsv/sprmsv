/* Publications, ordered newest first.
   Fields per entry:
     title    — publication title
     authors  — array of author names; an entry of the form {me:"..."} is
                rendered highlighted
     venue    — journal / conference / preprint string
     thumb    — optional path to a figure; a placeholder is shown if omitted
     links    — array of {text, url, icon}, where icon is a Font Awesome or
                Academicons class (e.g. "ai ai-arxiv", "fa-brands fa-github") */

const PUBLICATIONS = [
  {
    title: "Imposing Boundary Conditions on Neural Operators via Learned Function Extensions",
    authors: [{ me: "Sepehr Mousavi" }, "Siddhartha Mishra", "Laura De Lorenzis"],
    venue: "ICML 2026",
    thumb: "static/images/pubs/olbc.jpg",
    links: [
      { text: "arXiv", url: "https://arxiv.org/abs/2602.04923", icon: "ai ai-arxiv" },
      { text: "Code", url: "https://github.com/sprmsv/olbc", icon: "fa-brands fa-github" },
    ],
  },
  {
    title: "Geometry Aware Operator Transformer as an Efficient and Accurate Neural Surrogate for PDEs on Arbitrary Domains",
    authors: [
      "Shizheng Wen", "Arsh Kumbhat", "Levi Lingsch", { me: "Sepehr Mousavi" },
      "Yizhou Zhao", "Praveen Chandrashekar", "Siddhartha Mishra",
    ],
    venue: "NeurIPS 2025",
    thumb: "static/images/pubs/gaot.jpg",
    links: [
      { text: "arXiv", url: "https://arxiv.org/abs/2505.18781", icon: "ai ai-arxiv" },
      { text: "Project", url: "https://camlab-ethz.github.io/GAOT/", icon: "fa-solid fa-globe" },
      { text: "Code", url: "https://github.com/camlab-ethz/GAOT", icon: "fa-brands fa-github" },
    ],
  },
  {
    title: "RIGNO: A Graph-based Framework for Robust and Accurate Operator Learning for PDEs on Arbitrary Domains",
    authors: [
      { me: "Sepehr Mousavi" }, "Shizheng Wen", "Levi Lingsch",
      "Maximilian Herde", "Bogdan Raonić", "Siddhartha Mishra",
    ],
    venue: "NeurIPS 2025",
    thumb: "static/images/pubs/rigno.jpg",
    links: [
      { text: "arXiv", url: "https://arxiv.org/abs/2501.19205", icon: "ai ai-arxiv" },
      { text: "Code", url: "https://github.com/camlab-ethz/rigno", icon: "fa-brands fa-github" },
    ],
  },
  {
    title: "Importance of OCT-derived biomarkers for the recurrence of central serous chorioretinopathy",
    authors: [
      "Emilien Seiler", "Léon Delachaux", "Jennifer Cattaneo", "Ali Garjani",
      "Thibaud Martin", "Alexia Duriez", "Jérémy Baffou", { me: "Sepehr Mousavi" },
      "Ilenia Meloni", "Ciara Bergin", "Mattia Tomasoni", "Chiara M. Eandi",
    ],
    venue: "Scientific Reports, 14(1), 2024",
    thumb: "static/images/pubs/oct.jpg",
    links: [
      { text: "Paper", url: "https://www.nature.com/articles/s41598-024-75275-7", icon: "fa-solid fa-file-lines" },
    ],
  },
  {
    title: "Cohort Builder: A Software Pipeline for Generating Patient Cohorts",
    authors: [
      { me: "Sepehr Mousavi" }, "Ali Garjani", "Adham Elwakil", "Laurent Pierre Brock",
      "Alexandre Dherse", "Edwige Forestier", "Marine Palaz", "Emilien Seiler",
      "Alexia Duriez", "Thibaud Martin", "Thomas Wolfensberger", "Reinier Schlingemann",
      "Ilenia Meloni", "Ciara Bergin", "Mattia Tomasoni",
    ],
    venue: "Studies in Health Technology and Informatics, IOS Press, 316, 2024",
    thumb: "static/images/pubs/cohort.jpg",
    links: [
      { text: "Paper", url: "https://ebooks.iospress.nl/doi/10.3233/SHTI240613", icon: "fa-solid fa-file-lines" },
    ],
  },
  {
    title: "An Integrated Turbocharger Matching Program for Internal Combustion Engines",
    authors: [{ me: "Sepehr Mousavi" }, "Amir Nejat", "Seyed Saeed Alaviyoun", "Mahdi Nejat"],
    venue: "Journal of Applied Fluid Mechanics, 14(4), 2021",
    thumb: "static/images/pubs/turbo.jpg",
    links: [
      { text: "Paper", url: "https://www.jafmonline.net/article_1153.html", icon: "fa-solid fa-file-lines" },
    ],
  },
];
