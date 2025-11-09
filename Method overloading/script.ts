class User {
    skills: string[];

    addSkill(skill: string) : void;
    addSkill(skills: string[]) : void;
    addSkill(skillOrSkills: string | string[]) : void {
        if(typeof skillOrSkills === 'string') {
            this.skills.push(skillOrSkills);
        } else if(Array.isArray(skillOrSkills)) {
            this.skills = this.skills.concat(skillOrSkills);
        }
    }
}