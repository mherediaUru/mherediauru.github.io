"""Generate the public CV from the published professional summary."""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer

output = Path(__file__).resolve().parents[1] / "public" / "matias-heredia-resume.pdf"
ink = colors.HexColor("#17213b")
muted = colors.HexColor("#48546d")
accent = colors.HexColor("#2448ad")

styles = {
    "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=26, leading=30, textColor=ink),
    "role": ParagraphStyle("role", fontName="Helvetica-Bold", fontSize=11, leading=15, textColor=ink),
    "heading": ParagraphStyle("heading", fontName="Helvetica-Bold", fontSize=11, leading=15, textColor=accent, spaceBefore=12, spaceAfter=4),
    "job": ParagraphStyle("job", fontName="Helvetica-Bold", fontSize=10, leading=14, textColor=ink, spaceBefore=7, keepWithNext=True),
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=9.6, leading=13.2, textColor=muted, alignment=TA_LEFT),
}
story = []


def paragraph(text, style="body"):
    story.append(Paragraph(text, styles[style]))


paragraph("Matias Heredia", "name")
paragraph("Software Engineering Team Lead", "role")
story.append(Spacer(1, 5))
paragraph(
    'Montevideo, Uruguay &nbsp; | &nbsp; '
    '<link href="mailto:herediasanchezmatias@gmail.com" color="#2448ad">herediasanchezmatias@gmail.com</link>'
    ' &nbsp; | &nbsp; <link href="https://mherediauru.github.io/" color="#2448ad">Portfolio</link>'
    ' &nbsp; | &nbsp; <link href="https://github.com/mherediaUru" color="#2448ad">GitHub</link>'
)
paragraph("Profile", "heading")
paragraph("Hands-on engineering lead with 10+ years of experience in full-stack SaaS and production AI. I lead six senior engineers at Ambassador Software and ship across the stack alongside the team.")
paragraph("Experience", "heading")
paragraph("Ambassador Software | Software Engineering Team Lead | Jun 2026 - present", "job")
paragraph("Set release priorities with Product and mentor engineers through design and code reviews. Built Hiro AI's visual editing workflow with LangGraph and LangChain, including human approval, prompt regression evaluations, and production monitoring. Made Playwright checks mandatory for merges and deployments. Built QA Report for test data, API and browser checks, and Jira documentation drafts. Automated weekly delivery reporting with Claude.")
paragraph("Ambassador Software | Senior Software Engineer | Aug 2023 - May 2026", "job")
paragraph("Developed SaaS features across Django, React, and Next.js. Contributed Terraform configuration and deployment scripts for the move from EC2 to ECS. Following the team migration, the platform supported 20M+ monthly users.")
paragraph("Slice via Intive | Senior Software Engineer | Jan 2021 - Jul 2023", "job")
paragraph("Delivered React redesign and Node.js backend refactoring for a high-traffic ordering platform. Identified performance bottlenecks, evaluated tradeoffs, and coached engineers joining the team.")
paragraph("MILC Group via CodigoDelSur | Full Stack Developer | Jun 2017 - Dec 2020", "job")
paragraph("Designed AWS services linking dairy operations, iOS and Android apps, and field sensors. Added offline synchronization and collaborated directly with US clients.")
paragraph("Icitelco | Junior Developer | Feb 2016 - Jun 2017", "job")
paragraph("Built and maintained business management features and REST and SOAP integrations using Java and PostgreSQL.")
paragraph("Technology", "heading")
paragraph("TypeScript, React, Next.js, Node.js, Python, Django, PostgreSQL, AWS, Terraform, LangGraph, LangChain, Playwright")
paragraph("Education and languages", "heading")
paragraph("Bachelor's Degree in Software Engineering, Universidad de la República, 2019")
paragraph("Spanish (native) and English (advanced)")

SimpleDocTemplate(
    str(output), author="Matias Heredia", title="Matias Heredia | Software Engineering Team Lead",
    leftMargin=0.68 * inch, rightMargin=0.68 * inch, topMargin=0.62 * inch, bottomMargin=0.62 * inch,
).build(story)
