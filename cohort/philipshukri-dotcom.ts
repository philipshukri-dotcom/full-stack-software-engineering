
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Philip Shukri",
  location: "Nairobi, Kenya",
  goals: [
    "Learn full-stack software engineering",
    "Master JavaScript and TypeScript",
    "Build real-world applications"
  ],
  githubUrl: "https://github.com/philipshukri-dotcom"
};

function introduce(member: CohortMember): string {
  const github = member.githubUrl
    ? ` You can find me on GitHub at ${member.githubUrl}.`
    : "";

  return `Hi, my name is ${member.name}. I am from ${member.location}. My goals are to ${member.goals.join(", ")}.${github}`;
}

console.log(introduce(member));
