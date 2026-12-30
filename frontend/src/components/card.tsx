
interface CardProps {
  title: string;
  description: string;
  image?: string;
  action?: string;
}

export default function Card({
  title,
  description,
  image,
  action,
}: CardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition">

      {image && (
        <img
          src={image}
          alt={title}
          className="w-full h-40 object-cover rounded-xl mb-5"
        />
      )}

      <h3 className="text-xl font-semibold text-gray-900">
        {title}
      </h3>

      <p className="text-gray-600 mt-3 leading-relaxed">
        {description}
      </p>

      {action && (
        <button className="mt-5 text-purple-600 font-semibold hover:text-purple-800">
          {action} →
        </button>
      )}

    </div>
  );
}
