import { Image, Container, Title, Text, Button, SimpleGrid } from '@mantine/core';
// import image from './image.svg';
// import classes from './NotFoundImage.module.css';

function ErrorPage() {
    return (
        <Container className="w-full min-h-screen bg-white">
            <SimpleGrid spacing={{ base: 40, sm: 80 }} cols={{ base: 1, sm: 2 }} className='w-full h-full items-center p-4'>
                <div>
                    <Title className="">Something is not right...</Title>
                    <Text c="dimmed" size="lg">
                        Page you are trying to open does not exist. You may have mistyped the address, or the
                        page has been moved to another URL. If you think this is an error contact support.
                    </Text>
                    <Button variant="outline" size="md" mt="xl" color='#18e2ca' className="">
                        Get back to home page
                    </Button>
                </div>
                <Image src="./src/assets/error404.jpg" className="" />
            </SimpleGrid>
        </Container>
    );
}

export default ErrorPage;