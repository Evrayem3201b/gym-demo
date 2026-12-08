// All photos are hotlinked from Unsplash (no local assets, no SVGs).
const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

export const IMG = {
  hero: u('1517836357463-d25dfeac3438', 2000),
  enjoy: u('1518611012118-696072aa579a', 1000),
  gymA: u('1534438327276-14e5300c3a48', 600),
  gymB: u('1571902943202-507ec2618e8f', 600),
  stepByStep: u('1544367567-0f2fcb009e0b', 600),
  flexible: u('1558611848-73f7eb4001a1', 1000),
  wearable: u('1552674605-db6ffd4facb5', 1200),
  form: u('1581009146145-b5ef050c2e1e', 600),
  coachAvatar: u('1548690312-e3b507d8c110', 200),
  coach: u('1594381898411-846e7d193883', 800),
  member: u('1593079831268-3381b0db4a77', 200),
  roadmap: u('1476480862126-209bfaa8edc8', 2000),
}
