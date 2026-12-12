import { Button, Card } from '@heroui/react';

const ProductCard = ({ product }) => {
  return (
    <Card className="relative h-[350px] w-full max-w-[320px] overflow-hidden">
      <img
        alt={product.name}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        src={product.image}
      />
      <Card.Footer className="z-10 mt-auto flex items-end justify-between">
        <div>
          <div className="text-base font-medium text-black sm:text-lg">{product.name}</div>
          <div className="text-xs font-medium text-black/50 sm:text-sm">৳{product.price}</div>
        </div>
        <Button className="bg-white text-black" size="sm" variant="tertiary">
          Get now
        </Button>
      </Card.Footer>
    </Card>
  );
};

export default ProductCard;