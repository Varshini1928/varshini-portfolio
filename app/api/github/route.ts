import {NextResponse} from "next/server";
const username=process.env.GITHUB_USERNAME??"Varshini1928";
const token=process.env.GITHUB_TOKEN;
const headers:HeadersInit={Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28",...(token?{Authorization:`Bearer ${token}`}:{})};
export async function GET(){
 try{
  const r=await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,{headers,next:{revalidate:3600}});
  if(!r.ok)throw new Error(`GitHub REST API returned ${r.status}`);
  const repos=await r.json(); let contributionDays:unknown[]=[]; let contributions=0;
  if(token){
   const query=`query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount color}}}}}}`;
   const g=await fetch("https://api.github.com/graphql",{method:"POST",headers:{...headers,"Content-Type":"application/json"},body:JSON.stringify({query,variables:{login:username}}),next:{revalidate:3600}});
   if(g.ok){const body=await g.json();const c=body?.data?.user?.contributionsCollection?.contributionCalendar;contributions=c?.totalContributions??0;contributionDays=c?.weeks?.flatMap((w:{contributionDays:unknown[]})=>w.contributionDays)??[];}
  }
  return NextResponse.json({repos,totals:{repositories:repos.length,stars:repos.reduce((t:number,x:{stargazers_count:number})=>t+x.stargazers_count,0),forks:repos.reduce((t:number,x:{forks_count:number})=>t+x.forks_count,0),contributions},contributionDays});
 }catch(error){return NextResponse.json({error:error instanceof Error?error.message:"GitHub data failed."},{status:502});}
}
