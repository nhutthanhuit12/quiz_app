import React, { useEffect, useState } from 'react'
import Result from './Result';

const quizData = [
  {
    "id": 1,
    "question": "Ngôn ngữ lập trình nào dưới đây là ngôn ngữ bậc thấp?",
    "options": ["Python", "Assembly", "Java", "C#"],
    "answer": "Assembly"
  },
  {
    "id": 2,
    "question": "Trong lập trình hướng đối tượng (OOP), tính kế thừa dùng để làm gì?",
    "options": [
      "Ẩn giấu dữ liệu",
      "Cho phép một lớp kế thừa thuộc tính và phương thức của lớp khác",
      "Đóng gói dữ liệu",
      "Tạo đối tượng mới từ lớp cũ"
    ],
    "answer": "Cho phép một lớp kế thừa thuộc tính và phương thức của lớp khác"
  },
  {
    "id": 3,
    "question": "Kết quả của biểu thức 3 + 2 * 4 trong Python là gì?",
    "options": ["20", "14", "11", "24"],
    "answer": "11"
  },
  {
    "id": 4,
    "question": "Thuật toán sắp xếp nào có độ phức tạp trung bình O(n log n)?",
    "options": ["Bubble Sort", "Selection Sort", "Quick Sort", "Insertion Sort"],
    "answer": "Quick Sort"
  },
  {
    "id": 5,
    "question": "Trong JavaScript, từ khóa 'let' khác 'var' ở điểm nào?",
    "options": [
      "let có phạm vi khối, var có phạm vi hàm",
      "let dùng cho hằng số, var không",
      "var chỉ dùng trong strict mode",
      "let không thể dùng trong vòng lặp"
    ],
    "answer": "let có phạm vi khối, var có phạm vi hàm"
  },
  {
    "id": 6,
    "question": "Trong C++, hàm nào được gọi khi đối tượng được khởi tạo?",
    "options": ["Destructor", "Constructor", "Init", "Create"],
    "answer": "Constructor"
  },
  {
    "id": 7,
    "question": "Kiểu dữ liệu nào trong Python là bất biến (immutable)?",
    "options": ["List", "Set", "Dictionary", "Tuple"],
    "answer": "Tuple"
  },
  {
    "id": 8,
    "question": "Cấu trúc dữ liệu nào hoạt động theo nguyên tắc FIFO?",
    "options": ["Stack", "Queue", "Tree", "Graph"],
    "answer": "Queue"
  },
  {
    "id": 9,
    "question": "Câu lệnh nào trong SQL dùng để lấy dữ liệu từ bảng?",
    "options": ["INSERT", "SELECT", "UPDATE", "DELETE"],
    "answer": "SELECT"
  },
  {
    "id": 10,
    "question": "Trong JavaScript, kết quả của typeof null là gì?",
    "options": ["'object'", "'null'", "'undefined'", "'number'"],
    "answer": "'object'"
  },
  {
    "id": 11,
    "question": "Trong Python, hàm nào dùng để lấy độ dài của danh sách?",
    "options": ["length()", "len()", "size()", "count()"],
    "answer": "len()"
  },
  {
    "id": 12,
    "question": "Từ khóa nào trong C++ dùng để cấp phát bộ nhớ động?",
    "options": ["malloc", "alloc", "new", "create"],
    "answer": "new"
  },
  {
    "id": 13,
    "question": "Tính đóng gói (encapsulation) trong OOP có tác dụng gì?",
    "options": [
      "Giấu chi tiết cài đặt bên trong lớp",
      "Tạo ra nhiều đối tượng giống nhau",
      "Tăng tốc độ thực thi chương trình",
      "Cho phép kế thừa nhiều lớp"
    ],
    "answer": "Giấu chi tiết cài đặt bên trong lớp"
  },
  {
    "id": 14,
    "question": "Trong HTML, thẻ nào được dùng để tạo liên kết đến trang khác?",
    "options": ["<div>", "<a>", "<link>", "<href>"],
    "answer": "<a>"
  },
  {
    "id": 15,
    "question": "Độ phức tạp thời gian trung bình của tìm kiếm nhị phân là gì?",
    "options": ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
    "answer": "O(log n)"
	}
]

const Quiz = () => {

	const[optionSelected, setOptionSelected] = useState('')
	const[userAnswers, setUserAnswers] = useState(Array.from({length: quizData.length}))
	const[currentQuestion, setCurrentQuestion] = useState(0)
	const[isQuizEnded, setIsQuizEnded] = useState(false)
	const[score, setScore] = useState(0)

	const handleSelectedOption = (option, index) => {
		setOptionSelected(option);
    if(option === quizData[currentQuestion].answer)
      setScore(prev => prev+1)

		const newUserAnswers = [...userAnswers]
		newUserAnswers[currentQuestion] = index
		setUserAnswers(newUserAnswers)
	}

	const goNext = () => {
		if(currentQuestion === quizData.length-1) 
			setIsQuizEnded(true)
		else 
			setCurrentQuestion(prev => prev+1);
	}
	
	const goBack = () => {
		if(currentQuestion > 0)
			setCurrentQuestion(prev => prev-1);
	}

	const restartQuiz = () => {
		setUserAnswers(Array.from({length: quizData.length}))
		setCurrentQuestion(0)
		setOptionSelected('')
		setIsQuizEnded(false)
		setScore(0)
	}
  
  const review = () => {
    setIsQuizEnded(false);
    setCurrentQuestion(0);
  }

	useEffect(() => {
		const answer = Number(userAnswers[currentQuestion])
		const pastOptionSelected = quizData[currentQuestion].options[answer]

		if(answer !== undefined)
			setOptionSelected(pastOptionSelected)
		else
			setOptionSelected('');
	}, [currentQuestion, userAnswers])


	if(isQuizEnded) 
		return (
			<Result 
				score={score}
				totalQuestionNum={quizData.length}
				restartQuiz={restartQuiz}
        review={review}
			/>
    )

	return (
		<div>
			<h2>Câu {currentQuestion+1}</h2>
			<p className='question'>{quizData[currentQuestion].question}</p>

			{quizData[currentQuestion].options.map((option, index) => (
				<button 
					key={option}
					className={`option ${option === optionSelected ? 'selected' : ''}`}
					onClick={() => handleSelectedOption(option, index)}
					disabled={!!optionSelected && optionSelected !== option}
				>
					{option}
				</button>
			))}

			{
				optionSelected ? (optionSelected === quizData[currentQuestion].answer ? 
					<p className='correct-answer'>Đáp án của bạn chính xác</p>
					 : <p className='incorrect-answer'>Đáp án của bạn sai</p>
					) : ('')
			}

			<div className='nav-buttons'>
				<button onClick={goBack} disabled={currentQuestion === 0}>Quay lại</button>
				<button onClick={goNext} disabled={!optionSelected}>
					{currentQuestion === quizData.length - 1 ? 'Hoàn thành quiz' : 'Kế tiếp'}
				</button>
			</div>
		</div>
	)
}

export default Quiz