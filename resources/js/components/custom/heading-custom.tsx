export default function HeadingCustom({
    title,
    description,
    variant = 'default',
}: {
    title: string;
    description?: string;
    variant?: 'default' | 'small';
}) {
    return (
        <div className="mb-5 grid gap-1">
            <h1 className="text-xl font-semibold tracking-tight">
                {title}
            </h1>

            <p className="text-sm text-muted-foreground">
                {description}
            </p>
        </div>
    );
}
