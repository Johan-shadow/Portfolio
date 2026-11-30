type props={
  topTtl: string,
  subTtl: string,
  as?: 'h1' | 'h2'
}

export default function Title({topTtl ,subTtl, as: Heading = 'h1'}: props) {
  return (
    <Heading className='font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-relaxed'>
        <span className='title-top relative inline-block bg-gradient-to-l from-[#ffffff] to-[#f9f9f9] bg-clip-text text-transparent'> {topTtl} </span>
        <br />
        <span className='relative inline-block bg-gradient-to-l from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent'> {subTtl} </span>
    </Heading>
  )
}
