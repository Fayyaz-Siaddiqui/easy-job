import { BlogGridContent } from "../../../blog-grid/page";

interface BlogCategoryPageProps {
    params: Promise<{
        category: string;
    }>;
}

export default async function BlogCategoryPage({ params }: BlogCategoryPageProps) {
    const { category } = await params;

    return <BlogGridContent selectedCategory={category} />;
}
