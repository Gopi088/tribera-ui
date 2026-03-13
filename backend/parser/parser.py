import sys
import json
import re
import spacy
import docx2txt
from pdfminer.high_level import extract_text

nlp = spacy.load("en_core_web_sm")

file_path = sys.argv[1]


def read_resume(path):

    if path.endswith(".pdf"):
        return extract_text(path)

    elif path.endswith(".docx"):
        return docx2txt.process(path)

    return ""


text = read_resume(file_path)

lines = [l.strip() for l in text.split("\n") if l.strip()]


# ---------- NAME ----------

name = ""

for line in lines[:6]:

    if len(line.split()) <= 4 and "@" not in line and "Phone" not in line:
        name = line
        break


# ---------- EMAIL ----------

email = ""

m = re.search(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}", text)

if m:
    email = m.group()


# ---------- PHONE ----------

phone = ""

m = re.search(r"\+?\d[\d\s\-]{8,}\d", text)

if m:
    phone = m.group()


# ---------- LOCATION ----------

location = ""

doc = nlp(text)

for ent in doc.ents:

    if ent.label_ == "GPE":

        location = ent.text
        break


# ---------- SKILLS ----------

skills = []

skills_db = [
"python","java","scala","sql","spark","pyspark",
"hadoop","aws","docker","kubernetes","react",
"node","mongodb","postgresql","linux","hive",
"redshift","glue","lambda","etl"
]

for skill in skills_db:

    if skill.lower() in text.lower():
        skills.append(skill)


# ---------- EXPERIENCE ----------

experience = []

date_pattern = r"(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)?\s?\d{4}\s*[–-]\s*(Present|Current|\d{4})"

for i,line in enumerate(lines):

    if re.search(date_pattern,line):

        duration = re.search(date_pattern,line).group()

        start,end = re.split(r"[–-]",duration)

        role = ""

        company = ""

        if i-2 >= 0:
            role = lines[i-2]

        if i-1 >= 0:
            company = lines[i-1]

        experience.append({

            "role":role,
            "company":company,
            "start":start.strip(),
            "end":end.strip()

        })


# ---------- EDUCATION ----------

education = []

edu_keywords = ["bachelor","master","b.tech","m.tech","degree","college","university"]

for line in lines:

    l = line.lower()

    for word in edu_keywords:

        if word in l:

            education.append(line)
            break


# ---------- PROJECTS ----------

projects = []

proj_section = re.search(
r"(projects|key projects)(.*?)(education|achievements|skills)",
text,
re.I | re.S
)

if proj_section:

    proj_lines = proj_section.group(2).split("\n")

    for l in proj_lines:

        l = l.strip()

        if len(l) > 10 and not l.startswith("•"):
            projects.append(l)


# ---------- SUMMARY ----------

summary = ""

s = re.search(
r"(summary|professional summary)(.*?)(skills|experience)",
text,
re.I | re.S
)

if s:

    lines_sum = s.group(2).split("\n")

    clean = []

    for l in lines_sum:

        if len(l.strip()) > 40:
            clean.append(l.strip())

    summary = " ".join(clean[:3])


# ---------- SCORE ----------

score = 0

if name: score += 10
if email: score += 10
if phone: score += 10
if location: score += 10
if skills: score += 20
if experience: score += 20
if education: score += 10
if projects: score += 10


data = {

"name":name,
"email":email,
"mobile_number":phone,
"location":location,
"skills":skills,
"summary":summary,
"experience":experience,
"education":education,
"projects":projects,
"resume_score":score

}

print(json.dumps(data))