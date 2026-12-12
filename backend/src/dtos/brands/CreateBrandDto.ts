export class CreateBrandDto{
    public readonly name:string;
    public readonly description:string;

    private constructor(name:string, description:string){
        this.name = name;
        this.description = description;
    }

    public static create(obj:unknown){
        if (!obj || typeof obj !=='object') {
            throw new Error('data is required');
        }
        const { name, description } = obj as Record<string, unknown>;

        if (typeof name !=='string' || !name.trim()) {
            throw new Error('name is required');
        }
        if (name.trim().length > 255) {
            throw new Error('name must have between 1 and 255 characters');
        }
        if (typeof description !=='string' || !description.trim()) {
            throw new Error('description is required');
        }

        return new CreateBrandDto(name.trim(), description.trim());
    }
}
