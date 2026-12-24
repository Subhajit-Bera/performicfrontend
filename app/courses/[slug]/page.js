import ReviewNote from '../../search/ReviewNote';
import View from './View';
import { record } from '../../search/catalogue';
import { detailMeta } from '../../search/metadata';
import { Breadcrumbs, CourseDirectorySchema } from '../../search/StructuredData';
import RelatedLinks from '../../search/RelatedLinks';
import { courseLinks } from '../../search/related';
import { sections } from '../../search/site';

const section = 'courses';

export async function generateMetadata({ params }) {
    return detailMeta(section, await record(section, (await params).slug));
}

export default async function Page({ params }) {
    const { slug } = await params;
    const data = await record(section, slug);
    const item = data.course ?? data;
    const path = '/' + section + '/' + slug;
    return <>
        <Breadcrumbs items={[[sections[section], '/' + section], [item.name, path]]} />
        <CourseDirectorySchema course={data.course} universities={data.universities} path={path} />
        <View key={slug} initial={data}>
            <RelatedLinks groups={await courseLinks(data)} />
            <ReviewNote path={path} record={item} />
        </View>
    </>;
}
