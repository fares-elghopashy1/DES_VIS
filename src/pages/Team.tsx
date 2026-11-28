import { Navigation } from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const faculty = [
  {
    name: 'Dean',
    role: 'Project sponsor',
    detail: 'Faculty of Computer Science',
    photo: '/images/supervisor.png',
    objectPosition: 'object-center',
  },
  {
    name: 'Supervisor',
    role: 'Project advisor',
    detail: 'Cryptography advisor',
    photo: '/images/ibra.png',
    objectPosition: 'object-center',
  },
];

const contributors = [
  {
    name: 'Ziad Moussa',
    role: 'Computer Science student',
    detail: 'Contributing to an interactive study of the Data Encryption Standard.',
    photo: '/images/ziad.jpeg',
    objectPosition: 'object-top',
  },
];

function MemberCard({
  name,
  role,
  detail,
  photo,
  objectPosition,
}: {
  name: string;
  role: string;
  detail: string;
  photo: string;
  objectPosition: string;
}) {
  return (
    <Card className="bg-card/80 border-border overflow-hidden">
      <div className="aspect-[4/3] bg-muted border-b border-border overflow-hidden">
        <img
          src={photo}
          alt={`Photo of ${name}`}
          className={`h-full w-full object-cover ${objectPosition}`}
        />
      </div>
      <CardHeader>
        <CardTitle className="text-2xl">{name}</CardTitle>
        <p className="text-sm text-primary font-mono">{role}</p>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{detail}</p>
      </CardContent>
    </Card>
  );
}

export default function Team() {
  return (
    <div className="min-h-screen bg-background pt-20">
      <Navigation />

      <div className="container max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-4 text-gradient-cyber">Project team</h1>
        <p className="text-muted-foreground mb-10">Faculty sponsors and the DES visualizer contributor</p>

        <h2 className="text-xl font-semibold mb-4">Faculty</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {faculty.map((member) => (
            <MemberCard key={member.photo} {...member} />
          ))}
        </div>

        <h2 className="text-xl font-semibold mb-4">Contributor</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contributors.map((member) => (
            <MemberCard key={member.photo} {...member} />
          ))}
        </div>
      </div>
    </div>
  );
}
