import NotFoundTicket from '@/components/NotFoundTicket/NotFoundTicket';
import PageContainer from '@/components/PageContainer/PageContainer';
import cls from './NotFound.module.css';

/** 404 inside the site layout: the header stays, so there is only one logo and the menu still works. */
export default function NotFound() {
    return (
        <PageContainer>
            <div className={cls.page}>
                <NotFoundTicket />
            </div>
        </PageContainer>
    );
}
