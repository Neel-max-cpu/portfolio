import React, { JSX, useState } from 'react'
import { Button } from '../ui/button';
import { ArrowUpRight, CodeXml, Database, FileText, GitBranch, Github, Rocket, Server } from 'lucide-react';
import { FaLinkedin, FaLinkedinIn } from 'react-icons/fa';
import { projects, skills } from '@/data/dataMaps';
import CustomizedTimeline from '../TimeLine/CustomizedTimeline';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import toast from 'react-hot-toast';
import { totalmem } from 'os';

const Hero = () => {
    const image = "/images/p1.jpg";
    const leetCodeLogo = "/images/leetcode.png";
    const leetCodeLogo1 = "/images/leetcode1.png";

    const iconMap: Record<number, JSX.Element> = {
        1: <CodeXml className="w-6 h-6 text-blue-600" />,
        2: <Server className="w-6 h-6 text-green-600" />,
        3: <Database className="w-6 h-6 text-purple-600" />,
        4: <GitBranch className="w-6 h-6 text-orange-600" />
    };

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (loading) return;
        setLoading(true);

        const form = e.currentTarget;
        const data = new FormData(form);
        try {
            const response = await fetch(form.action, {
                method: form.method,
                body: data,
                headers: { Accept: "application/json" },
            })
            if (response.ok) {
                toast.success("Thanks For contacting, will get back to you as soon as I can 😊");
                form.reset();
            }
            else {
                toast.error("Oops! There was a problem please try again 😥");
            }
        }
        catch (error: any) {
            toast.error("Network error, please try again 😥");
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="w-full h-min-screen lg:p-30 p-5 pt-40 bg-[#E5E7EB] pl-10 pr-10">
            {/* main section divided into 2 parts flex - about */}
            {/* <div id="about" className="flex flex-col lg:flex-row w-full space-y-5 lg:space-x-5">                
                <div className="w-full lg:w-3/5 lg:p-4">                    
                    <h1 className="font-bold text-4xl mb-4">Hi, I'm Neel Bhattachaya</h1>
                    <p className="text-justify">
                        Hi, I'm a software developer who loves building things that are both useful
                        and enjoyable to use. I work across the full stack with React, Next.js, Angular,
                        Java Spring Boot, and Node.js, and I'm always excited about bringing ideas to life.
                        If you've got something cool in mind, let's create it together!
                    </p>                    
                    <div className="mt-10 flex flex-wrap space-x-4 space-y-4">
                        <a
                            href="https://github.com/Neel-max-cpu"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button type="button" className="bg-[#fac638] p-5 text-slate-900 shadow-lg hover:cursor-pointer hover:bg-[#fac638] hover:shadow-xl hover:translate-y-[-3px]">
                                <Github />
                                <span className="">View Projects</span>
                            </Button>
                        </a>
                        <a
                            href="https://www.linkedin.com/in/neelbhatta/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button type="button" className="bg-[#0a66c2] p-5 text-slate-900 shadow-lg hover:cursor-pointer hover:bg-[#0a66c2] hover:shadow-xl hover:translate-y-[-3px]">
                                <FaLinkedinIn className="text-white" />
                                <span className="text-white">LinkedIn</span>
                            </Button>
                        </a>
                        <a
                            href="https://drive.google.com/file/d/1ZRhPigcY8ovWM0P58yJVN7GT3OlACEM4/view?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button type="button" className="bg-white border-2 border-blue-600 p-5 text-slate-900 shadow-lg hover:cursor-pointer hover:bg-white hover:shadow-xl hover:translate-y-[-3px]">
                                <FileText className="" />
                                <span className="text-blue-500">Resume</span>
                            </Button>
                        </a>
                        <a
                            href="https://leetcode.com/u/neelbhatta22/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button type="button" className="bg-black px-4 py-[21px] text-yellow-500 shadow-lg hover:cursor-pointer hover:shadow-xl hover:translate-y-[-3px] hover:bg-black !text-center">                                
                                <img src={leetCodeLogo1} alt="" className="size-5 shrink-0 object-contain" />
                                <span className="text-Yellow-500">Leet Code</span>
                            </Button>
                        </a>
                    </div>

                </div>                
                <div className="w-full lg:flex-1 p-4 flex items-start justify-center">
                    <div className="rounded bg-white p-3 shadow-lg">
                        <img src={image} alt="" className="w-64 rounded" />
                    </div>
                </div>
            </div> */}

            {/* new main section */}
            <div
                id="about"
                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-violet-50 via-white to-white px-6 py-10 shadow-sm sm:px-10 lg:px-12 lg:py-14"
            >
                <div className="flex flex-col items-center gap-10 lg:flex-row lg:justify-between lg:gap-12">
                    <div className="w-full lg:max-w-2xl">
                        <p className="font-mono text-sm text-blue-700">
                            Full-Stack Software Developer
                        </p>

                        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
                            Neel Bhattachaya
                        </h1>

                        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                            I build reliable, user-focused web applications—from responsive
                            interfaces to scalable backend APIs. I work across the full stack with
                            React, Next.js, Angular, Java Spring Boot, and Node.js, and I’m always
                            excited to bring ideas to life.
                        </p>

                        <ul className="mt-5 flex flex-wrap gap-2">
                            {["React", "Next.js", "Angular", "Java Spring Boot", "Node.js"].map(
                                (technology) => (
                                    <li
                                        key={technology}
                                        className="rounded-md border border-slate-200 bg-white/80 px-2.5 py-1 text-xs font-mono text-slate-700"
                                    >
                                        {technology}
                                    </li>
                                ),
                            )}
                        </ul>

                        <div className="mt-7 flex flex-wrap gap-3">
                            <a
                                href="https://github.com/Neel-max-cpu"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button
                                    type="button"
                                    className="bg-[#fac638] p-5 text-slate-900 shadow-lg hover:cursor-pointer hover:bg-[#fac638] hover:shadow-xl hover:translate-y-[-3px]"
                                >
                                    <Github />
                                    <span>View Projects</span>
                                </Button>
                            </a>

                            <a
                                href="https://www.linkedin.com/in/neelbhatta/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button
                                    type="button"
                                    className="bg-[#0a66c2] p-5 text-slate-900 shadow-lg hover:cursor-pointer hover:bg-[#0a66c2] hover:shadow-xl hover:translate-y-[-3px]"
                                >
                                    <FaLinkedinIn className="text-white" />
                                    <span className="text-white">LinkedIn</span>
                                </Button>
                            </a>

                            <a
                                href="https://drive.google.com/file/d/1ZRhPigcY8ovWM0P58yJVN7GT3OlACEM4/view?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button
                                    type="button"
                                    className="border-2 border-blue-600 bg-white p-5 text-slate-900 shadow-lg hover:cursor-pointer hover:bg-white hover:shadow-xl hover:translate-y-[-3px]"
                                >
                                    <FileText />
                                    <span className="text-blue-500">Resume</span>
                                </Button>
                            </a>

                            <a
                                href="https://leetcode.com/u/neelbhatta22/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button
                                    type="button"
                                    className="bg-black px-4 py-[21px] text-yellow-500 shadow-lg hover:cursor-pointer hover:shadow-xl hover:translate-y-[-3px] hover:bg-black !text-center"
                                >
                                    <img
                                        src={leetCodeLogo1}
                                        alt=""
                                        className="size-5 shrink-0 object-contain"
                                    />
                                    <span className="text-Yellow-500">Leet Code</span>
                                </Button>
                            </a>
                        </div>
                    </div>

                    <div className="w-full max-w-sm shrink-0 rounded-2xl border border-slate-200 bg-white/70 p-3 shadow-sm">
                        <img
                            src={image}
                            alt="Neel Bhattachaya"
                            className="aspect-[4/5] w-full rounded-xl object-cover"
                        />

                        <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-3 text-xs font-mono text-slate-600">
                            <span className="flex items-center gap-2">
                                <span className="size-2 rounded-full bg-blue-600" />
                                Full-stack development
                            </span>
                            <span>Frontend + Backend</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* OLD Featured Projects - projects */}
            {/* <div id="projects" className="mt-10 w-full">
                <h1 className="text-2xl font-bold mb-5">Featured Projects</h1>
                <div className="grid grid-col-1 gap-2 lg:grid-cols-3 space-x-5">
                    {projects.map((item, i) => {
                        return (
                            <div
                                key={item.id}
                                // className="grid grid-rows-4 space-y-4">
                                className="grid grid-rows-[auto_auto_2fr_auto_1fr] space-y-4"
                                data-aos="fade-right" data-aos-anchor-placement="top-center" data-aos-delay={`${i * 100}`}
                            >
                                <div className="rounded bg-white p-3 shadow-lg">
                                    <img src={item.image} alt="" className="rounded h-full w-full object-cover" />
                                </div>
                                <p className="font-medium text-lg">{item.heading}</p>
                                <ul className="list-disc text-justify list-inside text-sm text-gray-700 space-y-0.5">
                                    {item.description.map((point, idx) => (
                                        <li key={idx}>{point}</li>
                                    ))}
                                </ul>
                                <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Button type="button" className="w-2/5 bg-[#fac638] p-5 text-slate-900 shadow-lg hover:cursor-pointer hover:bg-[#fac638] hover:shadow-xl hover:translate-y-[-3px]">
                                        <Rocket />
                                        <span className="">Link</span>
                                    </Button>
                                </a>
                            </div>
                        )
                    })}
                </div>
            </div> */}

            {/* Featured Projects */}
            <section id="projects" className="mt-10 w-full">
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Featured Projects
                        </h2>
                        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                            Selected full-stack and frontend builds—from travel booking and
                            document analysis to interactive quizzes.
                        </p>
                    </div>

                    <p className="shrink-0 text-xs font-mono text-slate-500">
                        <span className="mr-2 inline-block size-2 rounded-full bg-blue-600" />
                        {projects.length} shipped builds
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {projects.map((item, i) => (
                        <article
                            key={item.id}
                            className={`overflow-hidden rounded-xl border border-slate-200 bg-white ${i === 0 ? "md:col-span-2 md:grid md:grid-cols-2" : "flex flex-col"
                                }`}
                            data-aos="fade-up"
                            data-aos-anchor-placement="top-center"
                            data-aos-delay={`${i * 100}`}
                        >
                            <div
                                className={`overflow-hidden bg-slate-100 p-3 ${i === 0 ? "md:flex md:items-center" : ""
                                    }`}
                            >
                                <img
                                    src={item.image}
                                    alt={`${item.heading} project preview`}
                                    className={`aspect-[16/9] w-full rounded-lg object-cover ${i === 0 ? "md:aspect-auto md:min-h-52" : ""
                                        }`}
                                />
                            </div>

                            <div className="flex flex-col p-5">
                                <p className="text-xs font-mono text-blue-700">{item.category}</p>
                                <h3 className="mt-2 text-lg font-semibold leading-snug">
                                    {item.heading}
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-slate-600">
                                    {item.summary}
                                </p>

                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {item.technologies.map((technology) => (
                                        <li
                                            key={technology}
                                            className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-mono text-slate-700"
                                        >
                                            {technology}
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                                    <a
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-md bg-[#fac638] px-3 py-2 text-sm font-medium text-slate-900 transition-colors duration-300 ease-in-out shadow-xl hover:bg-[#fac638] hover:shadow-xl hover:translate-y-[-3px]"
                                    >
                                        View Project
                                        <ArrowUpRight className="size-4" aria-hidden="true" />
                                    </a>

                                    <span className="text-right text-xs font-mono text-slate-500">
                                        {item.meta}
                                    </span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* OLD Skills */}
            {/* <div id="skills" className="mt-10 w-full">
                <h1 className="text-2xl font-bold   mb-5">Skills</h1>                
                <div className="grid grid-col-1 gap-2 lg:grid-cols-4 space-x-5">
                    {skills.map((item, i) => {
                        return (
                            <div
                                key={item.id}
                                className="border rounded-lg p-4 shadow-sm space-y-3 bg-white"
                                data-aos="fade-up" data-aos-anchor-placement="top-center" data-aos-delay={`${i * 100}`}
                            >
                                {iconMap[item.id]}
                                <h1 className="text-lg font-medium">{item.heading}</h1>
                                <ul className="list-disc list-inside text-sm text-[#0a169a] space-y-1">
                                    {item.desc.map((point, idx) => (
                                        <li key={idx}>{point}</li>
                                    ))}
                                </ul>
                            </div>
                        )
                    })}
                </div>
            </div> */}

            {/* Skills */}
            <section
                id="skills"
                className="mt-10 w-full rounded-2xl border border-slate-200 bg-white px-6 py-8 shadow-sm sm:px-8 lg:px-10 lg:py-10"
            >
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Skills &amp; Tech Stack
                        </h2>
                        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                            Full-stack engineering across modern interfaces, scalable APIs,
                            relational and document databases, and collaborative Git workflows.
                        </p>
                    </div>

                    <p className="shrink-0 text-xs font-mono text-slate-500">
                        <span className="mr-2 inline-block size-2 rounded-full bg-blue-600" />
                        {skills.length} core disciplines
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
                    {/* at big screen 12 column but based on id giving the occupying the column eg id with 3 givig it 5 columns, id with 4 7 columns, rest both with id 1 and 2 6 columns - half half */}
                    {skills.map((item, i) => (
                        <article
                            key={item.id}
                            className={`flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md ${item.id === 3
                                ? "lg:col-span-5"
                                : item.id === 4
                                    ? "lg:col-span-7"
                                    : "lg:col-span-6"
                                }`}
                            data-aos="fade-up"
                            data-aos-anchor-placement="top-center"
                            data-aos-delay={`${i * 100}`}
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${item.id === 1
                                        ? "bg-blue-50"
                                        : item.id === 2
                                            ? "bg-emerald-50"
                                            : item.id === 3
                                                ? "bg-violet-50"
                                                : "bg-amber-50"
                                        }`}
                                    aria-hidden="true"
                                >
                                    {iconMap[item.id]}
                                </div>

                                <div>
                                    <h3 className="font-semibold leading-tight">{item.heading}</h3>
                                    <p className="mt-1 text-xs font-mono text-slate-500">
                                        {item.subtitle}
                                    </p>
                                </div>
                            </div>

                            <p className="mt-4 text-sm leading-6 text-slate-600">
                                {item.summary}
                            </p>

                            <div className="mt-5 border-t border-slate-100 pt-3">
                                <ul className="flex flex-wrap gap-2">
                                    {item.technologies.map((technology) => (
                                        <li
                                            key={technology}
                                            className={`rounded-md px-2.5 py-1 text-xs font-mono ${technology.includes("Learning") ||
                                                technology.includes("Exploring")
                                                ? "border border-blue-200 bg-blue-50 text-blue-700"
                                                : "bg-slate-100 text-slate-700"
                                                }`}
                                        >
                                            {technology}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    ))}
                </div>
            </section>


            {/* Experience */}
            <div id="experience" className="mt-10 w-full">
                <h1 className="text-2xl font-bold mb-5">Experience</h1>
                {/* timeline */}
                <CustomizedTimeline />
            </div>

            {/* Old Contact me Section */}
            {/* <form
                id="contactMe"
                // action="https://formspree.io/f/xpwlvenn"
                action={process.env.NEXT_PUBLIC_FORM}
                method="POST"
                className="mt-10 w-full"
                onSubmit={handleSubmit}
            >
                <h1 className="text-2xl font-bold mb-5">Contact Me</h1>
                <div className="flex flex-col space-y-3">
                    <h1 className="font-medium">Email</h1>
                    <Input className="bg-white lg:w-2/6 h-10 border -ml-2" type="email" name="email" placeholder="yourmail@example.com" required />
                    <h1 className="font-medium">Message</h1>
                    <Textarea className="bg-white lg:w-2/6 h-24 border -ml-2" name="message" placeholder="Your Message" required />
                </div>
                <Button
                    type="submit"
                    className="bg-[#fac638] p-5 text-slate-900 shadow-lg hover:cursor-pointer hover:bg-[#fac638] hover:shadow-xl hover:translate-y-[-3px] mt-3 -ml-2 disabled:opacity-70"
                    disabled={loading}
                >
                    <span className="">{loading ? "Sending..." : "Contact Me"}</span>
                </Button>
            </form> */}
            {/* Contact me Section */}
            <section
                id="contactMe"
                className="mt-10 grid w-full grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white px-6 py-8 shadow-sm sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-12 lg:px-10 lg:py-12"
            >
                <div>
                    <p className="font-mono text-sm text-blue-700">Contact</p>
                    <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                        Let&apos;s build
                        <br />
                        something together
                    </h2>
                    <p className="mt-4 max-w-lg leading-7 text-slate-600">
                        Have an open role, freelance project, or technical question? Drop a note
                        and I&apos;ll get back to you as soon as I can.
                    </p>

                    <div className="mt-6 rounded-2xl border border-slate-300 bg-white p-5">
                        <p className="flex items-center gap-2 font-medium">
                            <span className="size-2 rounded-full bg-blue-600" />
                            Open to full-stack opportunities
                        </p>
                        <p className="mt-3 text-xs font-mono text-slate-500">
                            Typical response time: as soon as I can
                        </p>
                    </div>

                    <div className="mt-6 border-t border-slate-300 pt-4">
                        <p className="mb-3 text-xs font-mono text-slate-500">Elsewhere</p>
                        <div className="flex flex-wrap gap-x-6 gap-y-3">
                            <a
                                href="https://www.linkedin.com/in/neelbhatta/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-sm text-slate-700 hover:text-blue-700"
                            >
                                LinkedIn <ArrowUpRight className="size-4" />
                            </a>
                            <a
                                href="https://github.com/Neel-max-cpu"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-sm text-slate-700 hover:text-blue-700"
                            >
                                GitHub <ArrowUpRight className="size-4" />
                            </a>
                            <a
                                href="https://leetcode.com/u/neelbhatta22/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-sm text-slate-700 hover:text-blue-700"
                            >
                                LeetCode <ArrowUpRight className="size-4" />
                            </a>
                        </div>
                    </div>
                </div>

                <form
                    action={process.env.NEXT_PUBLIC_FORM}
                    method="POST"
                    className="rounded-2xl border border-slate-300 bg-white p-5 sm:p-8"
                    onSubmit={handleSubmit}
                >
                    <label htmlFor="contact-email" className="text-sm font-medium">
                        Email
                    </label>
                    <Input
                        id="contact-email"
                        className="mt-2 h-12 rounded-xl border-slate-200 bg-slate-50 px-4 placeholder:text-slate-400 focus-visible:bg-white"
                        type="email"
                        name="email"
                        placeholder="you@domain.com"
                        required
                    />

                    <label htmlFor="contact-message" className="mt-5 block text-sm font-medium">
                        Message
                    </label>
                    <Textarea
                        id="contact-message"
                        className="mt-2 min-h-32 resize-y rounded-xl border-slate-200 bg-slate-50 px-4 py-3 placeholder:text-slate-400 focus-visible:bg-white"
                        name="message"
                        placeholder="Tell me a bit about the project or role..."
                        required
                    />

                    <Button
                        type="submit"
                        className="mt-5 bg-[#fac638] px-5 py-5 text-slate-900 shadow-sm hover:cursor-pointer hover:bg-[#fac638] hover:shadow-xl hover:translate-y-[-3px] disabled:cursor-not-allowed disabled:opacity-70"
                        disabled={loading}
                    >
                        {loading ? "Sending..." : "Send Message"}
                        <Rocket className="ml-1 size-4" />
                    </Button>
                </form>
            </section>
        </div>
    )
}

export default Hero