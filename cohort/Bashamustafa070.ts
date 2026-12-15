
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Mustafa Basha",
  location: "Kenya",
  goals: [
    "Learn TypeScript",
    "Become a full-stack software engineer",
    "Build real-world software applications"
  ],
  githubUrl: "https://github.com/Bashamustafa070"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}. I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
