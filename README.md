# Grading Palette picker AI workflow

This repository provides a workflow to help grade the **Palette Picker** project using an AI-assisted checklist and manual review. The process is designed to ensure that all required features and best practices are present in a Palette Picker implementation.

## File Structure

- `ai-checklist.md`: Contains the detailed rubric and checklist for grading Palette Picker projects. This file outlines all the requirements for structure, accessibility, and functionality.
- `README.md`: This file, which explains the grading workflow and file structure.
- (Other files and folders may be present depending on your grading session, such as the `grading` folder generated during the process.)

## Grading Workflow

1. **Clone the Fellow's Repository**
   - Clone the Palette Picker project you want to grade into the subfolder `fellow-sub` within your workspace.

2. **Run the AI Checklist**
   - In the `fellow-sub` directory, use the following prompt to instruct the AI to grade the project:

     ```bash
     in fellow-sub run the `@ai-checklist.md` on the folder `[fellow-repo-name]`.
     ```

   - This will generate a `grading` folder inside the fellow's repo, containing:
     - `01-outstanding.md`: Lists missing tasks or requirements.
     - `02-grade.md`: Provides a percentage grade based on completed tasks.
     - `03-feedback.md`: Offers feedback and suggestions for code review.

3. **Review the AI-Generated Markdown Files**
   - Examine the markdown files created by the AI to check for accuracy and completeness of the grading. Make any manual adjustments if necessary.

4. **Manual Verification**
   - Run the Palette Picker project locally to verify its functionality:

     ```bash
     npm run dev
     ```
     
   - Open the site in your browser and compare it against the checklist in `ai-checklist.md` to ensure all requirements are met.

## Notes

- The AI-generated grading is a starting point; always verify the results manually.
- Use the checklist in `ai-checklist.md` as your source of truth for grading.
- This workflow helps streamline and standardize the grading process for Palette Picker projects.

Happy grading!

